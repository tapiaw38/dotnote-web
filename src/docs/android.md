<script setup>
import PhoneAnimation from '../components/PhoneAnimation.vue'
</script>

# Dotnote for Android

Dotnote for Android is a beta for arm64 devices with Android 8.0 or later. Dotnote is not on Google Play yet. There is no iPhone or macOS app.

<div class="figure tint"><PhoneAnimation /></div>

## Install

Download `dotnote-android-0.1.0.apk` from the [Android beta release](https://github.com/tapiaw38/dotnote/releases/tag/android-v0.1.0). Verify its SHA-256 checksum against the checksum published with that release before opening it. Android will ask you to allow installation from the source you used to download the APK.

## Verify SHA-256

On Linux, calculate the downloaded APK’s checksum, from the folder where you saved it:

```sh
sha256sum dotnote-android-0.1.0.apk
```

On Windows, in PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 dotnote-android-0.1.0.apk
```

Compare the result with the APK’s SHA-256 checksum in the same release (`dotnote-android-0.1.0.apk.sha256`). If they do not match, do not install it.

## Sign in and join Sync

In Preferences, choose **Sign in**. The browser opens: sign in with Google and approve the code shown in Dotnote. An account is optional, but is needed for Cloud Sync.

To join an existing cloud library, sign in with the same account as your other device. In Preferences, open **Data synchronization**, choose **Dotnote Cloud**, enter the complete recovery code and choose **Join**. See [how to copy the code from your first device](/docs/cloud-sync#add-another-device).

Sync runs on Android only while the app is open. Pull down the note list or choose **Sync now** to sync manually.

## Update

When a newer APK is available, get it from [GitHub Releases](https://github.com/tapiaw38/dotnote/releases), verify its SHA-256 checksum against the release checksum and install it.
