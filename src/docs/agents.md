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

Dotnote has to be running while the agent works.

## Review a proposal

When an agent proposes something, the sidebar shows it. Open it to compare the text before and after, then accept or reject it.

## What an agent can do

| Tool | What it does |
| --- | --- |
| `list_notebooks`, `search_notes`, `read_note` | Read shared notes |
| `list_templates` | See the built-in templates |
| `propose_create_note` | Suggest a new note |
| `propose_patch_note` | Suggest an edit |
| `propose_set_note_status` | Suggest a new status |
| `propose_set_task_checked` | Suggest ticking a task |
| `propose_link_folder` | Ask to link a folder |
| `proposal_status` | Check whether you accepted |
| `sync_note` | Write a note to its linked folder |

## Direct write

If you trust an agent with a notebook, turn on Direct write. It can then create, edit, move, tag and trash notes in shared notebooks without asking. Edits keep a revision and deletions only go to Trash. Linking a folder still needs your approval.

If you were editing a note when an agent changed it, your text is saved separately as a “(conflicted copy)”.
