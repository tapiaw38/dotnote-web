# Agents over MCP

Dotnote can act as a local MCP server, so agents such as Claude Code and Codex can read the notes you choose. By default they can’t change anything: they propose, and you accept or reject.

## Connect one

1. Open Preferences → Agent bridge and enable access.
2. Choose which notebooks to share.
3. Copy the command for your agent and run it.

The command Preferences shows already points to your profile. With the default one, it looks like this on Linux:

```sh
claude mcp add dotnote --scope user -- dotnote mcp --user-data-dir ~/.config/Dotnote
codex mcp add dotnote -- dotnote mcp --user-data-dir ~/.config/Dotnote
```

And like this on Windows, with your own user name:

```powershell
claude mcp add dotnote --scope user -- dotnote mcp --user-data-dir "C:\Users\you\AppData\Roaming\Dotnote"
codex mcp add dotnote -- dotnote mcp --user-data-dir "C:\Users\you\AppData\Roaming\Dotnote"
```

Open Dotnote before you start the agent. Since version 0.5.0, an agent that was already connected can reconnect when you restart Dotnote or turn the bridge off and on. It has to read a note again before changing it. **No agents connected** means no session is active right now; proposals already sent are still available to review. In Dotnote 0.7.0 and later, pending note proposals survive a restart. If access wasn’t restored on launch, re-enable the bridge before accepting one. Explicitly disabling the bridge clears pending proposals.

## Review a proposal

When an agent proposes something, choose **Review proposals** in the agent panel. From Dotnote 0.6.2, the panel moves to the bottom of the note list when the sidebar is hidden. In Focus or Distraction free, the editor toolbar shows the pending count, and new proposals can be opened from a dismissible notice. You can also run **Review agent proposals** from Quick Open or press `Ctrl+Shift+A`.

The review shows the exact changes line by line, with added lines in green and removed lines in red. Changes far apart appear as separate regions. Decide whether to accept or reject the proposal.

If the note changed after the agent read it, accepting is refused: your note stays as it is and the proposal waits.

The line by line review needs Dotnote 0.5.0 or later. Earlier versions show the text before and after.

## See what changed

When an agent edits a note, or you accept its proposal, the editor shows what it did. Added lines are highlighted in green. Removed lines stay for a moment in red, then disappear, and the colours fade.

If a change is outside the view, a small button shows how many changes are waiting and takes you to the next one without moving your cursor. Opening a note with pending changes goes straight to the first.

While an agent reads or writes a note, the note list marks it with a bar for about nine seconds: teal for reading, amber for writing. From Dotnote 0.6.2 to 0.6.4 the bar lasted under two seconds and could be missed; 0.6.5 restores it.

An amber dot in the note list marks an unread agent change. Click the note to clear it. From Dotnote 0.6.2, this also works when the note is already open.

This needs Dotnote 0.2.0 or later and shows in the Edit and Split views. Changes that arrive through [folder sync](/docs/folder-sync) aren’t highlighted, and pending highlights are cleared when you close Dotnote.

To turn this off, open Preferences → Integrations → Agent bridge and clear **Highlight agent changes**. This setting needs Dotnote 0.3.0 or later.

## See where an agent wrote a note

In Dotnote 0.7.0 and later, an agent's new note or text change records its client, project, branch and commit when that information is available. The note list shows the origin of the last agent edit with a short commit hash. Use `repo:` and `branch:` to [filter by origin](/docs/search#filter-the-list). This information stays in Dotnote; it is not written to synced Markdown, exports or published Gists. Dotnote 0.6.5 drops it if it saves a library containing it.

The MCP process reads the repository it started in. If you switch to a different folder or worktree and the client keeps the old MCP process, reconnect from the new directory to get the new origin.

## Leave a handoff for the next session

Use the built-in **Agent session** template and the `session` tag to record what got done, what was verified, what is still open and where to resume. Keep the note in a shared notebook so the next agent can read it before making changes.

Dotnote 0.7.0 exposes `close_session` and `resume_session` as MCP prompts. They are not tools and not every client displays them. If yours doesn’t, ask the agent to leave or read a session handoff in plain language. Normal notebook permissions and proposal approval still apply.

## What an agent can do

| Tool | What it does |
| --- | --- |
| `list_notebooks`, `search_notes`, `read_note` | Read shared notes |
| `read_backlinks` | List the shared notes that link to one |
| `read_attachment` | Read an image or text file of a shared note, up to 5 MB |
| `list_templates` | See the built-in templates, and yours if you share them |
| `propose_create_notebook` | Suggest a notebook inside a shared one |
| `propose_create_note` | Suggest a new note |
| `propose_patch_note` | Suggest an edit |
| `propose_set_note_status` | Suggest a new status |
| `propose_set_task_checked` | Suggest ticking a task |
| `propose_link_folder` | Ask to link a folder |
| `proposal_status` | Check whether you accepted |
| `sync_note` | Write a note to its linked folder |

`read_backlinks`, `read_attachment` and `propose_create_notebook` need Dotnote 0.6.0 or later. A notebook created this way is shared with agents too.

## Share your templates

Agents only see the built-in templates unless you turn on **Share custom templates** in Preferences → Integrations → Agent bridge. Connected agents can then read the contents of your templates and their instructions for agents. It is off by default and needs Dotnote 0.6.0 or later.

## Direct write

If you trust an agent with a notebook, turn on Direct write and keep proposals allowed. It can then create, edit, move, tag and trash notes in shared notebooks without asking. Edits keep a revision and deletions only go to Trash. Linking a folder still needs your approval.

Save with **Update access** and reconnect the MCP client if it doesn’t list `create_note` or `update_note`. Direct write doesn’t turn proposals into edits: an agent that calls `propose_create_note` or `propose_patch_note` still queues a proposal. Ask it to use the direct tool if that’s what you want.

Since version 0.6.0, it can also create notebooks inside a shared one and attach files of up to 350 KB.

Since version 0.5.0, Direct write only works while proposals are allowed, so turning proposals off leaves agents read-only. What an agent writes this way also appears in the agent panel.

If you were editing a note when an agent changed it, your text is saved separately as a “(conflicted copy)”.
