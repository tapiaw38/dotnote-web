# Search

Press `Ctrl+F` to filter the note list, or `Ctrl+K` to jump straight to something.

## Filter the list

Plain words match titles, text and tags. Combine them with filters:

| Filter | Finds notes |
| --- | --- |
| `tag:release` | with that tag |
| `status:active` | with that status |
| `notebook:Home` | in that notebook |
| `title:plan` | with that word in the title |
| `is:pinned` | you pinned |
| `is:unread` | changed by an agent and not opened yet |
| `repo:gateway` | with that project in their [agent origin](/docs/agents#see-where-an-agent-wrote-a-note) |
| `branch:main` | with that branch in their agent origin |

Use quotes for phrases, and a minus sign to exclude something:

```text
tag:api status:"on hold" -draft
```

`repo:` and `branch:` need Dotnote 0.7.0 or later. They match the last recorded [agent origin](/docs/agents#see-where-an-agent-wrote-a-note), not the current branch of a synced folder. Use the same query syntax in [`dotnote ls`](/docs/terminal#find-and-edit-notes).

Since version 0.6.0, the note list highlights the words you searched for. In a [workspace](/docs/organize#workspaces), the search covers only that notebook and the ones inside it.

## Quick Open

`Ctrl+K` searches notes, notebooks, tags and commands together. Start with a symbol to look for only one kind of thing:

| Start with | To find |
| --- | --- |
| `>` | commands |
| `#` | tags |
| `@` | headings |
| `[]` | tasks |
| `/` | notebooks |

## Go to a notebook

**Go to Notebook…**, in the Navigate menu and in Quick Open, lists only the notebooks, with their path, icon and number of notes. It is the quickest way to change notebook when the sidebar is hidden. Type to filter by name or path, then:

| Press | To |
| --- | --- |
| `Enter` | open the notebook in the note list |
| `Ctrl+Enter` | open it as a [workspace](/docs/organize#workspaces) |
| `Shift+Enter` | move the open note there |

It has no shortcut by default; you can give it one in Preferences → Keybindings. This needs Dotnote 0.6.4 or later.
