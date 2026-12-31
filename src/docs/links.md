# Links between notes

Type `[[` and part of a title to link to another note. If no note matches, you can create one from the same menu.

## How a link looks

Links are ordinary Markdown with a `dotnote:` address, so they keep working when you rename or move the note:

```md
[Staging runbook](dotnote:3f1c2a90-5b7d-4e21-9c34-7a1d0e5b6c82)
```

## See what links here

When other notes link to the one you have open, its header shows how many. Click the number to list them and open one.

This needs Dotnote 0.6.0 or later.

## Link to one part

Add a heading or a range of lines to the address:

| Ending | Points to |
| --- | --- |
| `#rollback` | The heading “Rollback” |
| `#L12` | Line 12 |
| `#L12-L20` | Lines 12 to 20 |

You don’t have to write these by hand. Right-click a heading in the preview, or the line numbers in the editor, to copy a link.

## Open a note from another app

From Dotnote 0.7.0, **Copy address** in the note menu gives you a `dotnote:` address you can paste into another editor or app. Clicking it opens the note in Dotnote on Linux or Windows, even if the window is closed. Whether the app comes to the front can depend on your desktop.

On Linux you can also copy a link with [`dotnote link --copy`](/docs/terminal#copy-a-note-link-or-read-a-field). If you paste one into a chat with an agent, it can read the note through MCP only if you shared its notebook.

## Open a source file

Dotnote 0.7.0 can open local source files from the preview. Select an installed editor in **Preferences → Editing**, then open a note in a notebook and click a relative Markdown link or the filename above a code block:

````md
[Open the parser](src/parser.go#L42-L48)

```go filename="src/parser.go" line=42
func parse() {}
```
````

Both links open at line 42. If the notebook is linked to a Git folder, paths are relative to the repository root. Otherwise, Dotnote asks for a code folder and remembers it for that notebook; you can change it in **Preferences → Editing**. Only existing files within the code folder are opened. If you choose Neovim, pick a terminal too: it opens in a new terminal window.
