# AlphaZet Package Developer Guide (API 1)

## 1. What a Package Can Do

A package (`.vsix`) extends AlphaZet without modifying the host executable:

- Adds a topic window (`hub`) and embedded web pages (`pages`) rendered in Windows WebView2 using plain HTML, CSS, and JavaScript (ES modules).
- Registers editor tab viewers (`opens`) for specific file extensions.
- Exposes AI tools (`tools`) that the chat AI can invoke and the page answers through events.
- Connects installed command-line or engineering programs using a single JSON description (`extension/tools/<id>.json`).

No Node.js and no build step are required. Packaging uses Windows PowerShell 5.1.

## 2. Five Minutes to the First Window

1. Copy the `template-pack/` folder and rename it.
2. Update `publisher`, `name`, `alphabet.native`, `hub`, and `pages` in `extension/package.json`, and match `Id`, `Publisher`, and `Version` in `extension.vsixmanifest`.
3. Edit `extension/pages/notes.html`, `notes.css`, and `notes.js` (keep `<script src="/az.js"></script>` and `await az.ready`).
4. Pack and install into the local AlphaZet extensions directory:

```powershell
.\pack.ps1 -Path .\template-pack -Install
```

5. Restart AlphaZet and open your new topic window.

## 3. Fields of `package.json`

| Field | Required | Meaning |
|---|---|---|
| `name` | Yes | Package identifier (lowercase letters, digits, hyphens). |
| `publisher` | Yes | Publisher identifier. |
| `displayName` | Yes | Display name; supports `%displayName%` from NLS files. |
| `description` | Yes | Short description; supports `%description%` from NLS files. |
| `version` | Yes | Semantic version, e.g. `0.1.0`. |
| `icon` | No | Icon file path relative to `extension/`. |
| `engines.vscode` | Yes | Set to `"*"`. |
| `categories` | Yes | Array, e.g. `["Other"]`. |
| `private` | No | Set to `true` to prevent accidental npm publishing. |
| `alphabet.native` | Yes | Package identifier inside AlphaZet. |
| `alphabet.api` | Yes | Page interface version; currently `1`. |
| `alphabet.features` | No | Feature list, each item `{zh, en, usable}`. |
| `alphabet.language` | No | A language package: `{"id": "ja", "name": "日本語", "file": "strings.json"}`. It appears under Settings → Language; what is not translated stays English. See `template-language`. |
| `alphabet.next` | No | Next steps of a result: `[{"id", "zh", "en", "icon", "from": ["picture"\|"model"\|"film"\|"layers"\|"character"], "ask_zh", "ask_en", "mode"?: "film"\|"picture"}]`. Choosing one puts the file and the words into the message box, which the user reads and sends; `{file}` is the path. |
| `alphabet.hub` | No | Topic window definition: `{"zh", "en", "icon", "modes": ["chat", "ide"] (omit for both), "ai": true (keeps AI panel on the right)}`. |
| `alphabet.pages` | No | Pages inside the topic window: `[{"key", "file", "zh", "en", "icon"}]`. |
| `alphabet.opens` | No | Editor tab viewers by extension: `[{"ext": [...], "file", "key"?, "zh", "en", "icon"?}]`. |
| `alphabet.tools` | No | AI tools: `[{"name", "zh", "en", "page", "words", "asks", "about"}]`. |
| `alphabet.terminals` | No | Terminals offered on a phone or another PC through AlphaConnect: `[{"id", "title" (Chinese), "titleEn", "command"}]`, at most 12. The command runs on this PC when the user opens it. |
| `skills/<name>/SKILL.md` | No | Skills the package brings (a folder inside `extension/`, format of agentskills.io). All AIs share them; they go when the package is switched off or removed. |

## 4. The Interface (`/az.js`)

Every page must include `<script src="/az.js"></script>`. CSP blocks all external network loads; all host operations go through `az.call(method, params)`. Rejections return `{kind, text}` where `error.kind` is one of `no_engine`, `memory`, `refused`, `stopped`, `key`, `other`.

- `await az.ready`: resolves to `{api, version, page, file, project, lang: "zh"|"en", dark: bool, pack}`.
- `az.t(zh, en)`: returns the string matching the active language.
- `az.url(path)`: returns a local URL (with byte ranges) for an allowed image, film, or audio file.
- `:root` CSS variables: `--bg`, `--bar`, `--pop`, `--line`, `--text`, `--dim`, `--accent`, `--on-accent`, `--warn`, `--radius`, with `color-scheme` set automatically.

### Methods

| Method | Parameters | Result | Limits and Notes |
|---|---|---|---|
| `state.get` | `{key}` | Stored value | Scoped per package |
| `state.set` | `{key, value}` | – | 1 MB total per package |
| `files.list` | `{folder: "images"\|"films"\|"speech"\|"stories", ext?, limit?}` | `[{path, name, size, time}]` | Newest first; project `results/<folder>` or program folder |
| `files.read` | `{path}` | Text | Up to 5 MB; allowed files only |
| `files.write` | `{folder, name, text}` | `{path}` | Below that result folder only; `name` may contain subfolders |
| `files.bin` | `{path}` | – | Moves to recycle bin; result folders only |
| `files.reveal` / `files.open` / `files.play` / `files.copy` | `{path}` | – | Explorer / editor tab / default app / copy image to clipboard |
| `files.pick` | `{ext: [], many?: bool}` | `[path]` | Grants the page read access to picked files |
| `files.board` | `{path}` | – | Opens a drawing board over the image |
| `chat.attach` | `{paths, text?}` | – | Places files/text into the chat box without sending |
| `ai.ask` | `{prompt, system?}` | `{job: id}`, result `{text}` | Uses the user's main AI; trigger only after a click |
| `jobs.list` | `{}` | Job array | Jobs for this package since startup, newest first, max 60 |
| `jobs.stop` / `jobs.forget` | `{id}` | – | Stops or removes a job record |
| `services.list` | `{}` | `[{id, name, keys, has_key, models: [...]}]` | Lists cloud services and models |
| `services.key` | `{id, key}` | – | Stored in Windows Credential Manager, never read back; empty removes |
| `services.open` | `{id}` | – | Opens the key management page in the browser |
| `page.open` | `{key}` | – | Switches to another page in the same package |
| `media.picture` | `{prompt, negative?, aspect?, count?, seed?, steps?, strength?, reference?, mask?, take_memory?}` or `service, model` | `{job: id}`, result `{files, engine}` | On `memory` error, offer `take_memory: true` or another device |
| `media.upscale` | `{path}` | `{job: id}`, result `{files}` | Upscales a picture |
| `media.film` | `{service, model, prompt, seconds?, lines?, aspect?, first?, last?, sound?}` | `{job: id}`, result `{file}` | Generates a film |
| `media.speech` | `{text, voice?, name?}` | `{job: id}`, result `{file, seconds}` | Outputs WAV |
| `media.join` | `{parts: [{film, speech?}], name}` | `{job: id}`, result `{file}` | Joins into MP4 |
| `media.frame` | `{film, at: seconds\|"last"}` | `{path}` | Extracts a PNG frame |
| `media.info` | `{path}` | `{seconds, width, height, fps, sound}` | Reads media metadata |
| `voices.list` | `{}` | `[{id, name}]` | Lists available voices |
| `engine.info` | `{}` | `{installed, offered, running, ram, graphics, devices, config, cloud}` | Inspects local engine and hardware |
| `engine.install` / `engine.remove` / `engine.stop` | `{variant}` (install) | `{job: id}` / – / – | Installs, removes, or stops the local engine |
| `engine.choose` | Partial `config` | – | Sets `engine: "local"\|"comfy"\|"a1111"\|"cloud"`, model, device, URLs |
| `engine.check` | `{which: "comfy"\|"a1111"}` | `[model]` | Checks available models on external local backends |
| `models.list` | `{}` | `{installed, recommended}` | Lists installed and recommended models |
| `models.search` / `models.details` | `{query}` / `{repo}` | `[Hit]` / `Details` | Searches models and fetches details |
| `models.install` / `models.add` / `models.remove` | `{model}` / `{path}` / `{id}` | `{job: id}` / – / – | Installs, registers, or removes a model |
| `tool.answer` | `{call, text, files?, failed?}` | – | Answers the event `tool`, exactly once per call; `files` are paths of results |
| `tool.say` | `{call, text}` | – | Progress shown in the chat |
| `chat.draft` | `{text}` | – | Puts text into the message box; the user sends it |

### Events (`az.on(event, fn)`)

| Event | Payload | Notes and Limits |
|---|---|---|
| `job` | `{id, kind, state, text, step, total, preview, result, error, asked}` | Job progress; `state` is `queued`, `working`, `done`, `failed`, or `stopped`; jobs continue after page close |
| `theme` | `{dark: bool}` | Fired when light/dark theme changes |
| `shown` | `bool` | Fired when visibility changes; when `false`, stop films, animations, and rendering |
| `files` | – | Fired when a result folder changes |
| `close` | – | Fired before the page ends; save unsaved input with `state.set` |
| `tool` | `{call, name, args, body}` | Fired when the AI invokes a declared tool; reply with `tool.answer` |

## 5. AI Tools

Declare tools under `alphabet.tools` in `package.json`:

- `name`: tool identifier.
- `zh`, `en`: display labels.
- `page`: matching `key` in `alphabet.pages`; opened when the tool runs.
- `words`: Chinese and English trigger words that signal relevance to the AI.
- `asks`: boolean; `true` requires user confirmation before execution.
- `about`: English instructions and JSON examples for the AI.

In the page script, listen with `az.on("tool", ...)` and respond using `az.call("tool.answer", { call, text, files })`, with `failed: true` when it did not work. A stop arrives as `tool.stop` (`{call}`).

## 6. Engineering Descriptions

Place one JSON file per installed program at `extension/tools/<id>.json`. The file name must match `id`, and unknown fields are rejected. `package.json` needs `alphabet.native` and `"api": 1`, and `publisher` is your own name. Once the package is installed and on, the AI can use the program; the user is asked before every run. An `id` that an official package already has is not taken, and descriptions that break the rules are skipped.

- Required fields: `schema` (`1`), `id`, `name`, `maker`, `homepage`, `category` (`modeling`, `cad`, `fabrication`, `compute`, `electronics`, `simulation`, `civil`, `automation`, `chemical`, `office`, `game`), `licence` (`open`, `free`, `commercial`), `title` (`{zh, en}`), `keywords`, `find`, `run`, `guide` (200–4000 characters in English), `examples` (2–3 entries), and `check` (unless `mode` is `file_only`).
- `find`: specifies `exe`, `folders`, `env`, `registry`, `installed`, `progid`, `path`, and `with`: files of which one must exist when another program runs it (PowerShell, AutoCAD, WSL); or `"must": true` in `version`, so that it is not taken for installed.
- `run.script.name` may contain `{folder}` for programs that want the file named like its folder (Arduino).
- `run`: supports `batch`, `shell` (the script is PowerShell and calls the program with `run <arguments>`), `python_inside`, `com`, `http`, `socket`, and `file_only`; supports placeholders `{exe}`, `{exe_dir}`, `{dir}`, `{out}`, `{script}`, `{script_name}`, `{script_stem}`, `{dir_slash}`, `{out_slash}`.
- `tested`: leave empty unless `check` actually ran and passed against the real program.
- Never launch installers, downloads, sign-in dialogs, or licence prompts; use `file_only` if reliable automation is unavailable.

## 7. Icons

Use only these icon names for `hub.icon` and `pages[].icon`:

`archive` `book` `bot` `box` `brain` `chart` `chat` `check` `circuit` `clapperboard` `clock` `cloud` `code` `cpu` `dashboard` `database` `drafting` `factory` `file` `film` `flask` `folder` `gauge` `globe` `grid` `image` `key` `keyboard` `layers` `link` `lock` `map` `mic` `monitor` `network` `notebook` `package` `palette` `pencil` `phone` `play` `presentation` `radar` `scale` `search` `server` `settings` `shield` `sliders` `sound` `sparkles` `star` `table` `terminal` `users` `workflow` `wrench`

## 8. Rules

- **Nothing runs while hidden**: pages are created on first view and ended 60 s after last seen. When `shown` is `false`, stop rendering, films, and animations. No polling and no timers.
- **No secrets in files**: never store API keys, tokens, or private keys in package files. Store cloud keys only via `services.key` (Windows Credential Manager).
- **Ask before spending or deleting**: require an explicit user click or confirmation before any paid call or file deletion. `chat.attach` only populates the chat box and must not auto-send.
- **Licences**: include an explicit licence file (e.g. MIT) and declare it accurately when publishing.
- **Privacy**: CSP prevents external requests from pages. Never access or transmit files outside the user's explicit selection or allowed result folders.

## 9. Trying, Packing, and Publishing

1. **Try locally**: run `.\pack.ps1 -Path .\your-pack -Install` to copy `extension/` into `%USERPROFILE%\.alphabet\extensions\<publisher>.<name>-<version>`.
2. **Pack and check**: `pack.ps1` verifies required files, JSON syntax, referenced manifest files, the 10 MB per-file limit, `.exe` warnings, and secret patterns, writes `<name>-<version>.vsix`, and prints its SHA-256 hash.
3. **Publish**: create a GitHub release and attach the `.vsix` file.
4. **Public list**: open a pull request to the public package list repository with:
   - Package name
   - Direct download address of the `.vsix` release asset
   - SHA-256 hash printed by `pack.ps1`
   - Licence identifier (e.g. `MIT`)

## 10. Frequent Mistakes

- **Hard-coded colors**: breaks light/dark theme contrast. Use only the host `:root` CSS variables.
- **Not saving on `close`**: pages are terminated 60 s after hiding; call `state.set` to keep user input.
- **Calling `fetch` to internet URLs**: blocked by CSP; use `az.call`.
- **Breaking at 320 px width**: use `min-width: 0` and wrapping layouts so narrow panels do not clip.
- **Mismatched `id` or unknown fields in engineering JSON**: rejected by validation; never fill `tested` without running `check` against the real program.
- **Using PowerShell 7 syntax in `pack.ps1`**: keep scripts compatible with Windows PowerShell 5.1.
