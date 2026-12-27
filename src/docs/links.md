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

You can also paste one into a chat with an agent. It can only open the note if you shared its notebook.
