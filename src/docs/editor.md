# Editor

You write plain Markdown, coloured as you type. Switch between Edit, Split and Preview at the top of the note.

## Insert things with /

Type `/` on a line to insert headings, lists, tasks, code blocks, tables, images, alerts or links without remembering their syntax.

Suggestions for `/`, `[[`, alerts and emoji come back when you erase back to text that matches, for example after a typo. If you closed the menu with `Esc`, erasing doesn’t reopen it.

## Lists

`Tab` nests a list item under the one above and `Shift+Tab` moves it back up. Ordered lists are renumbered for you. If you need `Tab` to move the focus instead, press `Ctrl+M`; press it again to go back.

This needs Dotnote 0.6.0 or later.

## Several cursors

Edit in more than one place at once:

| Shortcut | What it does |
| --- | --- |
| `Ctrl+click` | Add a cursor |
| `Ctrl+Alt+↑` and `Ctrl+Alt+↓` | Add a cursor above or below |
| `Alt+drag` | Select a rectangle |
| `Ctrl+Shift+J` | Select the next occurrence |
| `Ctrl+Shift+L` | Select every occurrence |
| `Esc` | Go back to one cursor |

Some Linux desktops keep `Alt+drag` or the `Ctrl+Alt` arrows for moving windows. `Ctrl+click` always works. Several cursors need Dotnote 0.6.0 or later.

## Paste a web address

When you paste an address, a small menu offers what to do with it. Click an option, or press `Alt+Enter` to reach the menu from the keyboard:

- **Keep URL** leaves the address as it is.
- **Use page title** turns it into a link with the title of the page.
- **Insert code** appears for lines of a file on GitHub and brings in that code.

Pasting alone never contacts the site. Dotnote only does so when you choose the page title or the code. This needs version 0.6.0 or later.

## Code blocks

Write the language after the opening fence to colour the code. You can add the file it comes from, the first line number and a title:

````md
```go filename="limit/bucket.go" line=98 title="refill"
func (b *Bucket) Allow() bool {
  return b.tokens >= 1
}
```
````

The preview shows them above the code with line numbers and a copy button, which copies only the code. More than 100 languages are recognised, and the ones you don’t use aren’t loaded.

Code blocks like these, footnotes and coloured alerts in the preview need Dotnote 0.4.0 or later.

Since version 0.6.0, Dotnote suggests languages as you start a block. From 0.7.0, click a code block’s filename in the preview to [open it in your editor](/docs/links#open-a-source-file) at the specified line.

## Footnotes

Put a mark in the text and its note on a line of its own:

```md
Each client has its own limit.[^why]

[^why]: So one of them can’t use up the rest.
```

In the preview, the number takes you to the note and the arrow brings you back.

## Tables

In a table, `Tab` moves to the next cell and `Enter` to the next row. `Enter` on an empty last row leaves the table. A small toolbar adds and removes rows and columns.

## Math

Wrap inline formulas in `$…$` and blocks in `$$…$$`:

```md
$$
e^{i\pi} + 1 = 0
$$
```

## Diagrams

A code block marked `mermaid` becomes a diagram in the preview:

````md
```mermaid
graph LR
  Idea --> Draft --> Done
```
````

## Alerts

Start a quote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]` and put the text on the next line. The editor and the preview give each kind its own colour:

```md
> [!WARNING]
> Clocks can drift between servers.
```

## Images and files

Paste an image, drop a file on the editor or use Attach files. Dotnote stores a copy with your notes. Files can be up to 10 MB each.

Images from the web are not downloaded until you allow them, so opening a note doesn’t tell anyone that you read it.

## Vim mode

Turn it on in Preferences. It shares the system clipboard if you want, supports your own key mappings and understands commands such as `:w`.

## Focus

`Ctrl+Shift+D` hides the sidebar and note list. Distraction free hides more controls; press `Esc` to come back. From Dotnote 0.6.2, both modes still show a toolbar button if [agent proposals are waiting](/docs/agents#review-a-proposal).

## Notices

Messages from Dotnote are coloured by kind: success, information, warning or error. Success and information messages close by themselves. Warnings stay until you dismiss them.
