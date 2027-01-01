<script setup>
import CloudAnimation from '../components/CloudAnimation.vue'
</script>

# Cloud Sync

Cloud Sync keeps notes and attachments available on your devices. It is an optional free beta. On desktop you need Dotnote 0.8.0 or later. The [Android app](/docs/android) is also in beta.

Notes and attachments are encrypted on your device before upload. The server cannot read titles or content, but it can see identifiers, sizes and dates. Text sent to [Dotnote AI](/docs/ai) is not end-to-end encrypted; the AI service processes it.

<div class="figure tint"><CloudAnimation /></div>

Cloud Sync is different from [Folder sync](/docs/folder-sync), which links a notebook to a local folder of Markdown files.

> Save a backup before updating from 0.7.1 or earlier. Once Dotnote 0.8.0 opens your library, older versions cannot open it. See [Your data and backups](/docs/data).

## Turn it on

1. [Sign in](/docs/account) on your first device.
2. On desktop, open **Preferences → Sync** and choose **Turn on**. On Android, open Preferences → Data synchronization and choose **Dotnote Cloud**.
3. Save the complete recovery code somewhere safe.
4. Enter only the last group of four characters and choose **Confirm and turn on**.

## Add another device

Sign in with the same account. On desktop, open **Preferences → Sync** and choose **Turn on**. On Android, open Preferences → Data synchronization and choose **Dotnote Cloud**. Enter the complete recovery code from the first device and choose **Join**.

## Keep your recovery code safe

On an active device, choose **Show recovery code** in Sync. Keep a copy somewhere safe. Without the code and an active device, your cloud notes cannot be recovered. Nobody can reset the code.

## When sync runs

Changes upload about five seconds after you stop typing. Dotnote checks for changes every minute while the app is open. On Android, sync runs only while the app is open. Choose **Sync now** to run it manually; on Android you can also pull down the note list.

## Conflicts

If two devices change the same part of a note, Dotnote saves the other version as a note marked **(conflicted copy)**. Review both versions and keep what you need.

## Turn off or delete the cloud copy

In Sync, choose **Turn off** to stop syncing on this device. Your local notes and cloud copy stay. On Android, choose **Don't sync**.

To remove the cloud copy, choose **Delete cloud copy**, type `DELETE` and choose **Delete permanently**. Notes on this device stay here.

## Troubleshooting

Check the status and last sync time in Sync. If sync is paused, follow the message shown there.

- Sign in again if the session needs it.
- If cloud storage is full, free space. See your usage in Profile.
- If the recovery code is rejected on your first device, enter only its last group of four characters. On any other device, enter the complete code.
- If the cloud copy is missing or the cloud library changed, turn Sync off and on again. Local notes stay on this device.
- If Dotnote asks for a newer version, update it. If content cannot be read, update or contact support.
