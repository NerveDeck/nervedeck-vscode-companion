# Privacy

The NerveDeck VS Code Companion:

- **collects nothing and sends nothing.** It has no analytics, no telemetry and no crash
  reporting, and it connects to nothing but NerveDeck on your own computer.
- **listens only on your own computer** (`127.0.0.1`), so other devices on your network can't reach
  it, and it refuses requests from web pages.
- **answers only NerveDeck**, which asks it to run editor commands and to list your tasks, launch
  configurations, terminals and open files so you can pick one on a button. That information goes
  no further than NerveDeck on the same computer.
- **stores only its own settings** (port, optional password, on/off) in VS Code's settings.

The password, if you set one, is stored in plain text in VS Code's settings and in NerveDeck's
plugin settings on the same computer. It stops other programs on your computer from using the
companion; it isn't meant to protect anything beyond that.

For NerveDeck itself see the [NerveDeck privacy policy](https://github.com/NerveDeck/nervedeck/blob/master/app/src/legal/privacy.md).
Questions: open an issue at https://github.com/NerveDeck/nervedeck-vscode-companion/issues.
