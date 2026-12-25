# Editor

You write plain Markdown, coloured as you type. Switch between Edit, Split and Preview at the top of the note.

## Insert things with /

Type `/` on a line to insert headings, lists, tasks, code blocks, tables, images, alerts or links without remembering their syntax.

Suggestions for `/`, `[[`, alerts and emoji come back when you erase back to text that matches, for example after a typo. If you closed the menu with `Esc`, erasing doesn’t reopen it.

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

Start a quote with `[!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` or `[!CAUTION]` to colour it in the editor. The preview shows it as an ordinary quote.

## Images and files

Paste an image, drop a file on the editor or use Attach files. Dotnote stores a copy with your notes. Files can be up to 10 MB each.

Images from the web are not downloaded until you allow them, so opening a note doesn’t tell anyone that you read it.

## Vim mode

Turn it on in Preferences. It shares the system clipboard if you want, supports your own key mappings and understands commands such as `:w`.

## Focus

`Ctrl+Shift+D` hides everything except the note. Distraction free goes further and hides the controls as well; press `Esc` to come back.

## Notices

Messages from Dotnote are coloured by kind: success, information, warning or error. Success and information messages close by themselves. Warnings stay until you dismiss them.
