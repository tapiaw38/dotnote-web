# Dotnote for Android

Dotnote for Android is a beta for arm64 devices. The final APK is not published yet, and Dotnote is not on Google Play. There is no iPhone or macOS app.

## Install

When the APK is published, download it from [GitHub Releases](https://github.com/tapiaw38/dotnote/releases). Verify its SHA-256 checksum against the checksum published with that release before opening it. Android will ask you to allow installation from the source you used to download the APK.

## Verify SHA-256

On Linux, calculate the downloaded APK’s checksum, replacing the filename with the one you downloaded:

```sh
sha256sum path/to/dotnote.apk
```

On Windows, in PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 path\to\dotnote.apk
```

Compare the result with the APK’s SHA-256 checksum in the same release. If they do not match, do not install it.

## Sign in and join Sync

In Preferences, choose **Sign in**. The browser opens: sign in with Google and approve the code shown in Dotnote. An account is optional, but is needed for Cloud Sync.

To join an existing cloud library, sign in with the same account as your other device. In Preferences, open **Data synchronization**, choose **Dotnote Cloud**, enter the complete recovery code and choose **Join**. See [Cloud Sync](/docs/cloud-sync) for first-device setup and recovery.

Sync runs on Android only while the app is open. Pull down the note list or choose **Sync now** to sync manually.

## Update

When a newer APK is available, get it from [GitHub Releases](https://github.com/tapiaw38/dotnote/releases), verify its SHA-256 checksum against the release checksum and install it.
