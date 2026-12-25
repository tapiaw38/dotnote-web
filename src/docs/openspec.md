<script setup>
import SpecAnimation from '../components/SpecAnimation.vue'
</script>

# Work with OpenSpec

An [OpenSpec](https://openspec.dev) change is a folder of Markdown: a proposal, a design, tasks and specs. Link that folder and you can read and edit the change in Dotnote while your agent works on the same files in the repository.

There is no OpenSpec plugin to install. This uses [folder sync](/docs/folder-sync) and the [agent tools](/docs/agents).

<SpecAnimation class="figure" />

## Before you start

- [Connect your agent](/docs/agents) to Dotnote.
- Share the notebook where you want your changes to appear.
- Allow proposals in Preferences → Agent bridge.

## Bring a change into Dotnote

Ask your agent, in your own words:

```text
Link openspec/changes/dark-mode to my Gateway notebook in Dotnote.
```

The agent requests the link and Dotnote shows you the folder, how many files it has and which notebooks it would create. Nothing is linked until you approve it, even with Direct write on.

Each Markdown file becomes a note, and each subfolder becomes a notebook:

| In the repository | In Dotnote |
| --- | --- |
| `proposal.md` | A note in the change’s notebook |
| `design.md` | A note in the change’s notebook |
| `tasks.md` | A note in the change’s notebook |
| `specs/ui/spec.md` | A note in the notebook specs › ui |

Only `.md` files are linked. Other files in the change stay in the repository.

## Work from both sides

Edit the design in Dotnote and `design.md` changes in the repository. Save the file in Neovim, VS Code or any other editor and the note changes. Dotnote checks for changes every two seconds.

To Git these are ordinary edits, so you review and commit them as usual:

```sh
$ git status --short
 M openspec/changes/dark-mode/design.md
```

If the file is open in Neovim 0.13 or later, it reloads by itself when Dotnote or your agent changes it. Older versions reload it when you return to the window or run `:checktime`.

When your agent edits a file in the repository, the note follows in the same way. You don’t need to approve that in Dotnote, because the agent changed the file and not the note.

An agent can also suggest edits or tick tasks through Dotnote, and you review each one first. If you and the agent change the same file at once, both versions are kept and marked as a conflict.

## Archive the change

Archiving moves the folder, so the link pauses. Your notes stay as they are.

Ask the agent to move the link to the archived folder. Before you approve, Dotnote shows how many of the linked files are there and what would change. The notes keep their identity, so links to them still work.

You can also choose the new folder yourself from the notebook’s menu.
