<script setup>
import VersionCommand from '../components/VersionCommand.vue'
</script>

# Install

Dotnote runs on Linux and Windows. One command downloads the [latest release](https://github.com/tapiaw38/dotnote/releases/latest), verifies its SHA-256 checksum and installs it for your user.

For the Android beta, see [Dotnote for Android](/docs/android). The final APK is not published yet. There is no iPhone or macOS app.

## Linux

You need:

- An x86-64 computer with Wayland or X11
- glibc 2.35 or newer
- GTK 3 and WebKitGTK 4.1

```sh
curl -fsSL https://raw.githubusercontent.com/tapiaw38/dotnote/main/install.sh | sh
dotnote
```

Dotnote is installed under `~/.local` and added to your launcher. The script never runs `sudo`: if a library is missing, it prints the command for your distribution. For the Linux CLI in Dotnote 0.7.0 and later, see [Terminal commands](/docs/terminal).

## Windows

You need:

- Windows 10 (version 1803 or later) or Windows 11, x86-64
- The [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/#download-section)

In PowerShell, run:

```powershell
irm https://raw.githubusercontent.com/tapiaw38/dotnote/main/install.ps1 | iex
```

It installs `dotnote.exe` in `%LocalAppData%\Programs\Dotnote`, adds a Start menu shortcut and puts the folder on your user `PATH`. It never asks for administrator rights.

The executable isn’t code-signed. If you download it by hand from the releases page, SmartScreen may warn you: check the file against `SHA256SUMS`, then choose **More info → Run anyway**.

## Update or pick a version

Run the same command again to update. Your notes and settings are kept.

The examples pin the latest published version when GitHub reports it. Replace the version to install a different release. If the version is unavailable, the commands still install the latest release.

On Linux:

<VersionCommand system="linux" />

On Windows:

<VersionCommand system="windows" />

## Try it with a separate profile

A profile is the folder that holds your notes and settings. To experiment without touching your real one, point Dotnote somewhere else.

On Linux:

```sh
dotnote --user-data-dir /tmp/dotnote-test
```

On Windows, in PowerShell:

```powershell
dotnote --user-data-dir "$env:TEMP\dotnote-test"
```

## Uninstall

This removes the app and leaves your notes in place.

On Linux:

```sh
rm -f ~/.local/bin/dotnote
rm -f ~/.local/share/applications/dotnote.desktop
rm -f ~/.local/share/applications/dotnote-wails.desktop
rm -f ~/.local/share/icons/hicolor/512x512/apps/dotnote.png
rm -f ~/.local/share/icons/hicolor/512x512/apps/dotnote-wails.png
```

If `dotnote.desktop` belongs to another app, the installer used `dotnote-wails.desktop` instead: skip the `dotnote.desktop` and `dotnote.png` lines.

On Windows, close Dotnote and run:

```powershell
$directory = "$env:LOCALAPPDATA\Programs\Dotnote"
Remove-Item -Recurse -Force $directory
Remove-Item -Force "$([Environment]::GetFolderPath('Programs'))\Dotnote.lnk"
$key = [Microsoft.Win32.Registry]::CurrentUser.OpenSubKey('Environment', $true)
$entries = $key.GetValue('Path', '', 'DoNotExpandEnvironmentNames') -split ';' | Where-Object { $_ -and $_ -ne $directory }
$key.SetValue('Path', ($entries -join ';'), 'ExpandString')
$key.Close()
```

## Build from source

You only need this to run your own changes. These steps are for Linux and need Go 1.26, Node.js and npm, the development packages for GTK 3 and WebKitGTK 4.1, and the Wails command line tool.

```sh
go install github.com/wailsapp/wails/v2/cmd/wails@v2.15.0
export PATH="$PATH:$(go env GOPATH)/bin"
git clone https://github.com/tapiaw38/dotnote.git
cd dotnote
./install.sh --check
./install.sh
```

`--check` only reports what is missing. The last command builds the app and installs it to `~/.local`.
