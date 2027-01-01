# Folder sync

Link a notebook to a folder and its notes and `.md` files stay the same, in both directions. It’s useful for keeping a project’s docs in its repository while you write them in Dotnote.

Open the notebook’s menu, choose folder sync and pick a folder. Every Markdown file in it is imported.

From then on you can write in Dotnote or in any other editor. Dotnote checks both sides every two seconds.

Folder sync links to a local folder. [Cloud Sync](/docs/cloud-sync) is separate: it keeps encrypted notes available across devices.

## See the current Git branch

From Dotnote 0.7.0, if the linked folder is in a Git repository, the sidebar shows the branch next to the notebook. It updates after a branch switch without restarting the app. With a detached HEAD, it shows a short commit hash instead. Paused links and folders outside Git show neither.

This is the branch of the linked folder now, not the [branch recorded when an agent last wrote a note](/docs/agents#see-where-an-agent-wrote-a-note).

## If both sides change

Dotnote never picks a winner for you. The note is marked as a conflict and both versions are kept. The mark goes away once they match again.

## If the folder disappears

Switching branches or moving a project can make the folder vanish. The link pauses and the sidebar shows it; no notes are deleted.

If the folder comes back to the same place, sync resumes by itself. If it moved, choose its new location. Dotnote shows what would change before it does anything.

## If one file goes missing

The note stays, and the file is not created again behind your back. The note offers two choices: **Recreate file** or **Stop syncing this note**.

## On Windows

Windows ignores case in file names, so two spellings that differ only in case are the same file. Names Windows reserves, such as `CON`, get a `_` prefix in synced folders.
