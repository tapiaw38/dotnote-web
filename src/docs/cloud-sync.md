<script setup>
import CloudAnimation from '../components/CloudAnimation.vue'
import SyncJoinAnimation from '../components/SyncJoinAnimation.vue'
import SyncStartAnimation from '../components/SyncStartAnimation.vue'
</script>

# Cloud Sync

Cloud Sync keeps notes and attachments available on your devices. It is an optional free beta. Use Dotnote 0.8.1 or later on desktop and 0.1.1 or later on Android. The [Android app](/docs/android) is also in beta.

Notes and attachments are encrypted on your device before upload. The server cannot read titles or content, but it can see identifiers, sizes, dates and which encrypted files are unused. Text sent to [Dotnote AI](/docs/ai) is not end-to-end encrypted; the AI service processes it.

<div class="figure tint"><CloudAnimation /></div>

Cloud Sync is different from [Folder sync](/docs/folder-sync), which links a notebook to a local folder of Markdown files.

> Save a backup before updating to 0.8.1. Once it opens your library, older versions cannot open it. Update every device: 0.8.0 and earlier cannot download compressed images. See [Your data and backups](/docs/data).

## Turn it on

Do this once, on your first device.

1. [Sign in](/docs/account).
2. Open the sync settings:
   - **Desktop:** choose **Preferences → Sync → Turn on**.
   - **Android:** choose **Preferences → Data synchronization → Dotnote Cloud**.
3. Choose **Copy** and save the complete recovery code, for example in a password manager.
4. In **Last group of the recovery code**, enter only the last four characters.
5. Choose **Confirm and turn on**.

<div class="figure tint"><SyncStartAnimation /></div>

> **First device: last four characters. Every other device: the complete code.**

## Add another device

1. On the first device, open the sync settings, choose **Show recovery code** and then **Copy**.
2. Save the code where your other device can read it. A password manager you use on both is the easiest. You can also type it by hand. Don’t send it by chat or email.
3. On the other device, [sign in](/docs/account) with the same account.
4. Open the sync settings:
   - **Desktop:** choose **Preferences → Sync → Turn on**.
   - **Android:** choose **Preferences → Data synchronization → Dotnote Cloud**.
5. Paste the complete code in **Recovery code** and choose **Join**.

<div class="figure tint"><SyncJoinAnimation /></div>

## Keep your recovery code safe

On an active device, choose **Show recovery code** in Sync. Keep a copy somewhere safe. Without the code and an active device, your cloud notes cannot be recovered. Nobody can reset the code.

## When sync runs

Changes upload about five seconds after you stop typing. Dotnote checks for changes every minute while the app is open. On Android, sync runs only while the app is open. Choose **Sync now** to run it manually; on Android you can also pull down the note list.

## Images

Images are resized to 2000 px and compressed before they are encrypted and uploaded, so they use less cloud storage. The device where you added a picture keeps the original; your other devices get the compressed one. To upload originals, turn off **Compress images before uploading** in Sync.

Sync also lists cloud images that no note uses, so you can delete them and free space.

## Conflicts

If two devices change the same part of a note, Dotnote saves the other version as a note marked **(conflicted copy)**. Review both versions and keep what you need.

## Turn off or delete the cloud copy

In Sync, choose **Turn off** to stop syncing on this device. Your local notes and cloud copy stay. On Android, choose **Don't sync**.

To remove the cloud copy, choose **Delete cloud copy**, type `DELETE` and choose **Delete permanently**. Notes on this device stay here.

## Troubleshooting

Check the status and last sync time in Sync. If sync is paused, follow the message shown there.

- Sign in again if the session needs it.
- If cloud storage is full, delete [unused images](#images) or other content. See your usage in Profile.
- If the recovery code is rejected on your first device, enter only its last group of four characters. On any other device, enter the complete code.
- If the cloud copy is missing or the cloud library changed, turn Sync off and on again. Local notes stay on this device.
- If Dotnote asks for a newer version, update it. If content cannot be read, update or contact support.
