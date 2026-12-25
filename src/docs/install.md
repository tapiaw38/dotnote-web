# Install

Dotnote is built from source for now. There are no packaged downloads yet, but one script checks your system, builds the app and adds it to your launcher.

## What you need

- Linux with Wayland or X11
- Go 1.26
- Node.js and npm
- GTK 3 and WebKitGTK 4.1, including their development packages
- The Wails command line tool

Install Wails with Go, and make sure Go’s `bin` folder is on your `PATH`:

```sh
go install github.com/wailsapp/wails/v2/cmd/wails@v2.15.0
export PATH="$PATH:$(go env GOPATH)/bin"
```

## Build and install

```sh
git clone https://github.com/tapiaw38/dotnote.git
cd dotnote
./install.sh --check
./install.sh
```

`--check` only tells you what is missing. The second command installs for your user, without `sudo`: the program goes to `~/.local/bin` and the icon and launcher entry to `~/.local/share`.

Then open Dotnote from your launcher, or run:

```sh
dotnote
```

## Try it with a separate profile

A profile is the folder that holds your notes and settings. To experiment without touching your real one, point Dotnote somewhere else:

```sh
dotnote --user-data-dir /tmp/dotnote-test
```

## Uninstall

This removes the app and leaves your notes in place:

```sh
rm -f ~/.local/bin/dotnote
rm -f ~/.local/share/applications/dotnote.desktop
rm -f ~/.local/share/icons/hicolor/512x512/apps/dotnote.png
```

If you already had another launcher called `dotnote.desktop`, the installer kept it and used the name `dotnote-wails` instead. Remove those files too.
