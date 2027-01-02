# Your data and backups

Your local data is in one folder on your computer. An account and [Cloud Sync](/docs/cloud-sync) are optional.

| System | Folder |
| --- | --- |
| Linux | `~/.config/Dotnote`, or `Dotnote` inside `XDG_CONFIG_HOME` if you set it |
| Windows | `%AppData%\Dotnote` |

## Update if you use 0.5.0 or earlier on Linux

Versions 0.1.0 to 0.5.0 could lose changes on Linux during the first session of a new profile, or of one brought from the older Electron app. It could happen if another program, such as `sqlite3`, opened and closed `library.sqlite` while Dotnote was running, and Dotnote then didn’t close normally.

Version 0.6.0 fixes it. Close Dotnote normally, then [update](/docs/install).

## What’s in it

Notes, notebooks, tags, revisions and Trash live in `library.sqlite`, a regular SQLite database. Settings are JSON files next to it. Keys and tokens are kept in the system keyring instead, which on Windows is Credential Manager.

## When something leaves your computer

Only when you use a feature that needs it:

- **Cloud Sync:** encrypted notes and attachments are uploaded; the server can see identifiers, sizes, dates and which encrypted files are unused, but not titles or content.
- **Account:** signing in uses Dotnote Cloud and Google.
- **AI:** the text described in [AI in the editor](/docs/ai) goes to the provider you chose.
- **Publishing:** the note goes to GitHub.
- **Web images:** the image’s site gets a request after you allow it.
- **Pasted addresses:** the site gets a request if you choose to use the page title or insert the code.
- **Agents:** an agent you connect may send what it reads to its own provider.

## Backups

Save a backup from Library & backups, or choose a folder for automatic ones. The automatic backup is written when you close Dotnote, and you can also run it whenever you like. A backup is a complete snapshot, including attachments and revisions.

Restoring checks the backup before replacing anything and keeps a recovery copy of the library you had.

> [Cloud Sync](/docs/cloud-sync) can sync between devices. A backup folder inside a cloud drive protects your notes, but it isn’t two-way sync.

## If the library won’t open

Dotnote shows the error and stops writing, so the damage can’t get worse. Restore your latest backup to continue.
