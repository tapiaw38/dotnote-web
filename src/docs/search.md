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

Use quotes for phrases, and a minus sign to exclude something:

```text
tag:api status:"on hold" -draft
```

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
