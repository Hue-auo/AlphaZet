[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [string]$Path = "template-pack",

    [string]$OutDir = ".",

    [switch]$Install
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

function Fail([string]$Message) {
    Write-Error $Message
    exit 1
}

if (-not (Test-Path -LiteralPath $Path -PathType Container)) {
    Fail "Folder not found: $Path"
}

$root = (Resolve-Path -LiteralPath $Path).Path
$extDir = Join-Path $root "extension"

# 1. Check required files
$required = @(
    "[Content_Types].xml",
    "extension.vsixmanifest",
    "extension\package.json",
    "extension\README.md"
)
foreach ($rel in $required) {
    $full = Join-Path $root $rel
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) {
        Fail "Missing required file: $rel"
    }
}

# 2. Validate all JSON files
# ConvertFrom-Json refuses keys that differ only in upper and lower case, as texts of a language do.
Add-Type -AssemblyName System.Web.Extensions
$json = New-Object System.Web.Script.Serialization.JavaScriptSerializer
$json.MaxJsonLength = 100MB
$allFiles = Get-ChildItem -LiteralPath $root -Recurse -File
foreach ($f in $allFiles) {
    if ($f.Extension -ieq ".json") {
        try {
            $raw = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
            $null = $json.DeserializeObject($raw)
        } catch {
            $relPath = $f.FullName.Substring($root.Length + 1)
            Fail "Invalid JSON in ${relPath}: $($_.Exception.Message)"
        }
    }
}

$pkgPath = Join-Path $extDir "package.json"
$pkg = (Get-Content -LiteralPath $pkgPath -Raw -Encoding UTF8) | ConvertFrom-Json

if ([string]::IsNullOrWhiteSpace($pkg.name) -or [string]::IsNullOrWhiteSpace($pkg.publisher) -or [string]::IsNullOrWhiteSpace($pkg.version)) {
    Fail "extension\package.json must define name, publisher, and version."
}
if ($null -eq $pkg.alphabet -or $pkg.alphabet.api -ne 1) {
    Fail "extension\package.json must define alphabet.api = 1."
}

# 3. Check files named in package.json and extension.vsixmanifest exist
if ($pkg.PSObject.Properties["icon"] -and -not [string]::IsNullOrWhiteSpace($pkg.icon)) {
    $iconFull = Join-Path $extDir $pkg.icon
    if (-not (Test-Path -LiteralPath $iconFull -PathType Leaf)) {
        Fail "Manifest icon not found: extension\$($pkg.icon)"
    }
}

if ($pkg.alphabet.PSObject.Properties["pages"] -and $null -ne $pkg.alphabet.pages) {
    foreach ($p in $pkg.alphabet.pages) {
        $pFull = Join-Path $extDir $p.file
        if (-not (Test-Path -LiteralPath $pFull -PathType Leaf)) {
            Fail "Page file not found: extension\$($p.file)"
        }
    }
}

if ($pkg.alphabet.PSObject.Properties["opens"] -and $null -ne $pkg.alphabet.opens) {
    foreach ($o in $pkg.alphabet.opens) {
        $oFull = Join-Path $extDir $o.file
        if (-not (Test-Path -LiteralPath $oFull -PathType Leaf)) {
            Fail "Opens file not found: extension\$($o.file)"
        }
    }
}

[xml]$vsixXml = Get-Content -LiteralPath (Join-Path $root "extension.vsixmanifest") -Raw -Encoding UTF8
$assetNodes = $vsixXml.SelectNodes("//*[local-name()='Asset']")
foreach ($node in $assetNodes) {
    $assetPath = $node.GetAttribute("Path")
    if (-not [string]::IsNullOrWhiteSpace($assetPath)) {
        $aFull = Join-Path $root $assetPath
        if (-not (Test-Path -LiteralPath $aFull -PathType Leaf)) {
            Fail "Asset in extension.vsixmanifest not found: $assetPath"
        }
    }
}

# 4. Size limit (10 MB), .exe warning, and secret scan
$maxBytes = 10 * 1024 * 1024
$textExts = @(".json", ".js", ".html", ".css", ".md", ".txt", ".xml", ".ps1", ".yml", ".yaml", ".svg", ".vsixmanifest")
$secretPatterns = @(
    @{ Name = "OpenAI-style key"; Regex = "sk-[A-Za-z0-9]{20,}" },
    @{ Name = "Google API key"; Regex = "AIza[0-9A-Za-z\-_]{35}" },
    @{ Name = "GitHub token"; Regex = "ghp_[A-Za-z0-9]{36}" },
    @{ Name = "AWS access key"; Regex = "AKIA[0-9A-Z]{16}" },
    @{ Name = "Slack token"; Regex = "xox[baprs]-[0-9A-Za-z\-]{10,}" },
    @{ Name = "Private key block"; Regex = "-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----" }
)

foreach ($f in $allFiles) {
    $relPath = $f.FullName.Substring($root.Length + 1)

    if ($f.Length -gt $maxBytes) {
        Fail "File exceeds 10 MB limit ($($f.Length) bytes): $relPath"
    }

    if ($f.Extension -ieq ".exe") {
        Write-Warning "Executable included in package: $relPath. Avoid bundling .exe binaries unless required and disclosed."
    }

    if ($textExts -contains $f.Extension.ToLowerInvariant()) {
        $content = Get-Content -LiteralPath $f.FullName -Raw -Encoding UTF8
        if ($null -ne $content) {
            foreach ($pat in $secretPatterns) {
                if ([regex]::IsMatch($content, $pat.Regex)) {
                    Fail "Possible secret ($($pat.Name)) found in: $relPath"
                }
            }
        }
    }
}

# 5. Pack into <name>-<version>.vsix with forward slashes
if (-not (Test-Path -LiteralPath $OutDir -PathType Container)) {
    New-Item -ItemType Directory -Path $OutDir -Force | Out-Null
}
$outDirResolved = (Resolve-Path -LiteralPath $OutDir).Path
$vsixName = "$($pkg.name)-$($pkg.version).vsix"
$vsixPath = Join-Path $outDirResolved $vsixName

if (Test-Path -LiteralPath $vsixPath) {
    Remove-Item -LiteralPath $vsixPath -Force
}

$zip = [System.IO.Compression.ZipFile]::Open($vsixPath, [System.IO.Compression.ZipArchiveMode]::Create)
try {
    foreach ($f in $allFiles) {
        $entryName = $f.FullName.Substring($root.Length + 1).Replace("\", "/")
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
            $zip,
            $f.FullName,
            $entryName,
            [System.IO.Compression.CompressionLevel]::Optimal
        ) | Out-Null
    }
} finally {
    $zip.Dispose()
}

$hash = (Get-FileHash -LiteralPath $vsixPath -Algorithm SHA256).Hash.ToLowerInvariant()
Write-Output "Packed: $vsixPath"
Write-Output "SHA-256: $hash"

# 6. Optional local install for testing
if ($Install) {
    $targetBase = Join-Path $env:USERPROFILE ".alphabet\extensions"
    $targetDir = Join-Path $targetBase "$($pkg.publisher).$($pkg.name)-$($pkg.version)"
    if (Test-Path -LiteralPath $targetDir) {
        Remove-Item -LiteralPath $targetDir -Recurse -Force
    }
    New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
    Copy-Item -Path (Join-Path $extDir "*") -Destination $targetDir -Recurse -Force
    Write-Output "Installed to: $targetDir"
}
