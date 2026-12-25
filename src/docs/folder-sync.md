# Folder sync

Link a notebook to a folder and its notes and `.md` files stay the same, in both directions. It’s useful for keeping a project’s docs in its repository while you write them in Dotnote.

Open the notebook’s menu, choose folder sync and pick a folder. Every Markdown file in it is imported.

From then on you can write in Dotnote or in any other editor. Dotnote checks both sides every two seconds.

## If both sides change

Dotnote never picks a winner for you. The note is marked as a conflict and both versions are kept. The mark goes away once they match again.

## If the folder disappears

Switching branches or moving a project can make the folder vanish. The link pauses and the sidebar shows it; no notes are deleted.

If the folder comes back to the same place, sync resumes by itself. If it moved, choose its new location. Dotnote shows what would change before it does anything.

## If one file goes missing

The note stays, and the file is not created again behind your back. The note offers two choices: **Recreate file** or **Stop syncing this note**.

## On Windows

Windows ignores case in file names, so two spellings that differ only in case are the same file. Names Windows reserves, such as `CON`, get a `_` prefix in synced folders.
