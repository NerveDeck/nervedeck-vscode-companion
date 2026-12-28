# NerveDeck VS Code Companion

[![CI](https://github.com/NerveDeck/nervedeck-vscode-companion/actions/workflows/ci.yml/badge.svg)](https://github.com/NerveDeck/nervedeck-vscode-companion/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)
[![Stars](https://img.shields.io/github/stars/NerveDeck/nervedeck-vscode-companion?style=flat)](https://github.com/NerveDeck/nervedeck-vscode-companion/stargazers)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-buy_me_a_coffee-FF5E5B?logo=ko-fi&logoColor=white)](https://ko-fi.com/codewrath)
[![GitHub Sponsors](https://img.shields.io/badge/GitHub_Sponsors-sponsor-EA4AAA?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/HarshalKudale)

Lets the [NerveDeck](https://github.com/NerveDeck/nervedeck) dial and deck control Visual Studio Code. It
works in VS Code and in editors built on it that install from Open VSX (VSCodium, Cursor, Windsurf).

NerveDeck's **VS Code** plugin talks to this extension instead of sending keyboard shortcuts, so its
buttons work whatever your keybindings are, and VS Code doesn't need to be focused.

## What NerveDeck can do with it

- Command Palette, Quick Open, Explorer, Search, Source Control, Extensions, Problems
- Save All, Format Document, Split Editor, Zen Mode, toggle the sidebar, panel and terminal
- **Run Task** and a **Task Wheel** listing your tasks
- **Start Debugging** and a **Debug Wheel** listing your launch configurations; Stop Debugging
- **Focus Terminal**, New Terminal
- **Open Editor** and an **Open Editor Wheel** listing your open files
- **Custom Command**: any VS Code command ID

## Setup

1. Install this extension and, in NerveDeck, the **VS Code** plugin.
2. That's it: each VS Code window links to NerveDeck by itself (through NerveDeck's companion hub,
   on `127.0.0.1`), and the status bar shows **NerveDeck** with a broadcast icon once linked. No port
   or password to set; the link survives NerveDeck restarts.

**Older NerveDeck versions** (without the companion hub) reach the extension's HTTP action server on
`127.0.0.1:32145` instead; enter its port and optional password in the plugin's setup. Turn
`nervedeck.legacyServer` off once NerveDeck is up to date.

To find a command ID for **Custom Command**, run **NerveDeck: Copy a Command ID** from the Command
Palette.

### Several windows

Every VS Code window links to NerveDeck on its own, and tells NerveDeck when it gains focus, so
NerveDeck controls the window you used last. (With an older NerveDeck, only one window can hold the
HTTP port; focusing another window hands it over.)

### Remote windows

In Remote SSH, WSL and Dev Container windows the extension runs on your own computer, next to
NerveDeck, so nothing needs forwarding.

## Settings

| Setting | Default | |
|---|---|---|
| `nervedeck.autostart` | `true` | Link to NerveDeck when VS Code starts. |
| `nervedeck.legacyServer` | `true` | Also run the HTTP action server for older NerveDeck versions. |
| `nervedeck.port` | `32145` | Port of that action server. |
| `nervedeck.password` | empty | Password for that action server. |

## Privacy and security

The extension sends nothing anywhere and collects no data. It talks only to NerveDeck on your own
computer: the hub link goes to `127.0.0.1` with a token only your user can read, and its server
listens only on `127.0.0.1`, so other computers can't reach it. It also refuses requests from web pages, so a website you visit
can't drive your editor. See the [NerveDeck privacy policy](https://github.com/NerveDeck/nervedeck/blob/master/app/src/legal/privacy.md).

## Commands

- **NerveDeck: Link This Window to NerveDeck**
- **NerveDeck: Unlink This Window from NerveDeck**
- **NerveDeck: Show Connection Status**
- **NerveDeck: Copy a Command ID**

The hub link uses NerveDeck's companion protocol
([REFERENCE.md](https://github.com/NerveDeck/nervedeck-sdk/blob/master/nervedeck-protocol/REFERENCE.md),
via [`@nervedeck/companion`](https://www.npmjs.com/package/@nervedeck/companion)); the HTTP interface
for older NerveDeck versions is in
[PROTOCOL.md](https://github.com/NerveDeck/nervedeck-companion/blob/master/PROTOCOL.md).

## License

GNU AGPL 3.0 or later, see [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) (versions released before were MIT).
Contributions go under the [CLA](https://github.com/NerveDeck/.github/blob/master/CLA.md). "NerveDeck" is a
trademark, see [TRADEMARKS](https://github.com/NerveDeck/.github/blob/master/TRADEMARKS.md).
