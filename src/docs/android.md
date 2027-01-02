<script setup>
import AndroidDownload from '../components/AndroidDownload.vue'
import PhoneAnimation from '../components/PhoneAnimation.vue'
</script>

# Dotnote for Android

Dotnote for Android is a beta for arm64 devices with Android 8.0 or later. Dotnote is not on Google Play yet. There is no iPhone or macOS app.

<div class="figure tint"><PhoneAnimation /></div>

## Install

<AndroidDownload />

Verify its SHA-256 checksum against the checksum published with that release before opening it. Android will ask you to allow installation from the source you used to download the APK.

Use Dotnote 0.8.1 or later on your computer: earlier versions cannot download photos compressed on the phone.

## Verify SHA-256

On Linux, calculate the downloaded APK’s checksum, from the folder where you saved it:

```sh
sha256sum dotnote-android-*.apk
```

On Windows, in PowerShell:

```powershell
Get-FileHash -Algorithm SHA256 dotnote-android-*.apk
```

Compare the result with the APK’s SHA-256 checksum in the same release (the file ending in `.apk.sha256`). If they do not match, do not install it.

## Sign in and join Sync

In Preferences, choose **Sign in**. The browser opens: sign in with Google and approve the code shown in Dotnote. An account is optional, but is needed for Cloud Sync.

To join an existing cloud library, sign in with the same account as your other device. In Preferences, open **Data synchronization**, choose **Dotnote Cloud**, enter the complete recovery code and choose **Join**. See [how to copy the code from your first device](/docs/cloud-sync#add-another-device).

Sync runs on Android only while the app is open. Pull down the note list or choose **Sync now** to sync manually.

## Update

The [download link](#install) always points to the newest APK. Verify its SHA-256 checksum and install it over the version you have: your notes stay on the phone.
