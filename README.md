# AlphaZet

[繁體中文](README.zh-TW.md)

AlphaZet is a native AI workbench for Windows, written in Rust. It brings together AI chat, software development, media generation and your professional programs. This repository holds the installer, the packages and the release notes; the source code is not public.

[Website and 30 second video](https://hue-auo.github.io/AlphaZet/) · [Download](../../releases/latest) · [Discussions](../../discussions)

![A part and its chat in AlphaZet](docs/img/run.webp)

## Features

- **AI chat** with your own API keys, the command line AIs you installed, or models that run on your PC.
- **Development** with editor, terminal, Git, language servers, debugging and extensions from Open VSX.
- **Media**: pictures, videos, music and speech, which lead on to 3D models, characters and game assets.
- **Connected programs**: the AI writes a script, your engineering, office and game programs run it, and the result is checked.
- **Workflows** for work of several steps, on a schedule, and able to go on after a stop.

## Installation

1. Requirements: Windows 10 or 11, 64-bit. A graphics card is recommended for local models and media.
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

## Licence

AlphaZet is free for non-commercial use; all rights reserved. Third-party notices are in [THIRD_PARTY_LICENSES.txt](THIRD_PARTY_LICENSES.txt); the folder `template` has its own licence file. Product names are trademarks of their owners.
