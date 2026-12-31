# AlphaZet

[繁體中文](README.zh-TW.md)

**One AI runs out of quota, and the work stops. Another writes a script, and you still have to run it yourself.** AlphaZet is a native IDE for Windows that puts the AIs you already use into one window, lets the next one continue when a quota ends, and has your own programs run the result.

![An error is marked in the editor, the AI writes the fix, the program runs, and the next AI takes over when a quota ends](docs/img/demo.gif)

- **A complete IDE**: editor, terminal, Git, tests, debugging, Jupyter notebooks and Open VSX extensions.
- **Agents that share the work**: Claude Code, Codex, Antigravity, your API keys and local models (llama.cpp, Ollama).
- **Real programs, real files**: Blender, FreeCAD, OpenSCAD, KiCad, Godot and more. The AI asks before it runs one, and errors go back to be fixed.
- **Native Rust, no Electron**: about 79 MB of memory when idle, and nothing started in the background.
- **Your data stays with you**: no server of ours, no account, no telemetry. Works offline with local models.

**[Download for Windows 11](../../releases/latest)** · [Website and film](https://hue-auo.github.io/AlphaZet/) · [Discussions](../../discussions) · [Discord](https://discord.gg/Vv7RdPXV8Y) · [Write a pack](template/GUIDE.en.md)

Free for noncommercial use. This repository holds the installer, the packages, the pack template and the documents; the source code of the program is not public.

> This is still an early version. It may be unstable or behave in unexpected ways. Please back up important data first, and report any problems you find.

## Features

- **AI chat** with your own API keys, the command line AIs you installed, or models that run on your PC.
- **Development** with editor, terminal, Git, language servers, debugging and extensions from Open VSX.
- **Media**: pictures, videos, music and speech, which lead on to 3D models, characters and game assets.
- **Connected programs**: the AI writes a script, your engineering, office and game programs run it, and the result is checked.
- **Workflows** for work of several steps, on a schedule, and able to go on after a stop.

## Installation

1. Requirements: Windows 11, 64-bit. A graphics card is recommended for local models and media.
2. Download `AlphaZet-Setup.exe` from [Releases](../../releases/latest).
3. Compare the hash with `SHA256SUMS.txt`:

   ```powershell
   Get-FileHash .\AlphaZet-Setup.exe -Algorithm SHA256
   ```

4. Run the installer. The files are not signed yet, so Windows may show a warning.

## Packages

Packages are installed, switched off and removed under Extensions. A package that is not installed is never loaded.

| Package | Use |
|---|---|
| AlphaZet Ai Plus | Run multi-step work as flows and see the architecture |
| AlphaZet Automation | Let the AI write and test control and automation programs |
| AlphaZet CAD | Let the AI make parts and drawings with your CAD programs |
| AlphaZet Chemical Engineering | Let the AI run process simulation and property programs |
| AlphaZet Civil | Let the AI analyse structures and draw plans with your programs |
| AlphaZet AI CLI | Manage your installed command line AI tools in one place |
| AlphaZet Co-editing | Edit one project together in real time |
| AlphaZet Numerical Computing | Let the AI calculate, analyse data and draw charts |
| AlphaZet Drawing Board | Sketch in the editor and hand the sketch to the AI |
| AlphaZet Electronics | Let the AI simulate circuits with the programs you installed |
| AlphaZet 3D Printing and Machining | Let the AI prepare slicing settings and machining programs |
| AlphaZet Characters and Games | Let the AI make Live2D characters and game projects with your programs |
| AlphaZet Gemini Web | Use the Gemini web page you are signed in to from the chat |
| AlphaZet Media | Make pictures, videos and music |
| AlphaZet Local Models | Download and run AI models on this PC |
| AlphaZet 3D Modeling | Let the AI build 3D models with your modeling programs |
| AlphaZet Documents | Let the AI make documents with Word, Excel and PowerPoint |
| AlphaZet Remote Control | Control this PC from a phone or another computer |
| AlphaZet Remote Hosts | Work on remote hosts: files, transfer and status |
| AlphaZet Simulation | Let the AI run engineering simulations and chart the results |
| AlphaZet VPN | Use your home network from outside, or connect to other VPNs |

How to write a package: [template](template).

## Updates

The program shows when a new version is there; you decide. Packages are updated on their own, without a new installation.

## Privacy

See [PRIVACY.md](PRIVACY.md).

## Problems

In the program, Help → Report a Problem fills in the version for you, or use [Issues](../../issues) directly. Questions and ideas are welcome in the [Discussions](../../discussions). For security matters see [SECURITY.md](SECURITY.md).

## AlphaBook

The note app AlphaBook 0.1.0 Beta is the first program of our own that works with AlphaZet, for Windows, Android, iPhone and iPad. Downloads and steps are on the [download page](https://hue-auo.github.io/AlphaZet/download.html#book).

## Licence

AlphaZet is free for non-commercial use; all rights reserved. Third-party notices are in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt); the folder `template` has its own licence file. Product names are trademarks of their owners.
