# Your data and backups

Everything is in one folder on your computer. There is no account and no Dotnote server.

| System | Folder |
| --- | --- |
| Linux | `~/.config/Dotnote`, or `Dotnote` inside `XDG_CONFIG_HOME` if you set it |
| Windows | `%AppData%\Dotnote` |

## What’s in it

Notes, notebooks, tags, revisions and Trash live in `library.sqlite`, a regular SQLite database. Settings are JSON files next to it. Keys and tokens are kept in the system keyring instead, which on Windows is Credential Manager.

## When something leaves your computer

Only when you use a feature that needs it:

- **AI:** the text described in [AI in the editor](/docs/ai) goes to the provider you chose.
- **Publishing:** the note goes to GitHub.
- **Web images:** the image’s site gets a request after you allow it.
- **Agents:** an agent you connect may send what it reads to its own provider.

## Backups

Save a backup from Library & backups, or choose a folder for automatic ones. The automatic backup is written when you close Dotnote, and you can also run it whenever you like. A backup is a complete snapshot, including attachments and revisions.

Restoring checks the backup before replacing anything and keeps a recovery copy of the library you had.

> Dotnote doesn’t sync between computers. A backup folder inside a cloud drive protects your notes, but it isn’t two-way sync.

## If the library won’t open

Dotnote shows the error and stops writing, so the damage can’t get worse. Restore your latest backup to continue.
