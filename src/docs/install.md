# Install

Build Dotnote from source on Linux and add it to your launcher. One script checks your system, builds the app and installs it.

## What you need

- Linux with Wayland or X11
- Go 1.26
- Node.js and npm
- GTK 3 and WebKitGTK 4.1, with their development packages
- The Wails command line tool

## Install Wails

Install Wails with Go, then add Go’s `bin` folder to your `PATH`.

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

`--check` only reports what is missing. The second command installs to `~/.local`, so it needs no `sudo`.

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
