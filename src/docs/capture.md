# Quick capture

Quick capture opens a small window for a single note. It saves to the notebook you have selected in Dotnote, and discards the note if you leave it empty.

```sh
dotnote --quick-note
```

`Ctrl+Enter` or `Esc` saves and closes. The × button closes without saving.

## Use a system-wide shortcut

Set one in Preferences → Keybindings → System-wide shortcuts.

On Windows, Dotnote registers the shortcuts itself. It proposes `<Ctrl><Alt>n` for a quick note and `<Ctrl><Alt>d` to show or hide the window; press **Register shortcuts** to turn them on, and again after restarting Dotnote.

On Linux this needs a desktop that supports the GlobalShortcuts portal. If yours doesn’t, bind these commands in your desktop or window manager settings instead:

```sh
dotnote --quick-note
dotnote --toggle-window
```

The second one shows or hides the main window. If you use several profiles, add `--user-data-dir` to choose which one receives the command.
