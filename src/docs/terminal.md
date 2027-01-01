<script setup>
import TerminalAnimation from '../components/TerminalAnimation.vue'
</script>

# Use Dotnote from the terminal

Dotnote 0.7.0 adds note commands on **Linux**. Enable them in **Preferences → Integrations → Terminal commands**. They’re off by default: turning them on lets local programs read and change notes in the profile, not just the notebooks shared over MCP. Open Dotnote once to initialize a new profile; after that, the commands work with the window open or closed.

Run `dotnote help` to see the commands, or `dotnote help ls` for one command’s options. To use a different profile, put `--user-data-dir DIR` before the command.

<div class="figure tint"><TerminalAnimation /></div>

## Find and edit notes

```sh
dotnote ls --notebook Work --tag draft --status "On hold" --limit 10
dotnote ls 'report -status:Completed' --tag draft --tag backend
dotnote cat 3f1c2a90
dotnote show 3f1c2a90
```

Repeat `--tag` to require all the listed tags. You can combine flags with the same [search syntax](/docs/search) used in the app. `--limit` keeps the most recently updated matches. Use `--json` on `ls`, `cat` or `new` for scripts.

`cat` outputs the original Markdown when piped or redirected. `show` formats it for reading in the terminal, including simple Mermaid flowcharts drawn with boxes and arrows. Other diagrams, or ones that don’t fit, are shown as Mermaid source with a link to the note.

```sh
printf '# Draft\n' | dotnote new "Release notes" --notebook Work --tag draft
printf '\n- Review the changes\n' | dotnote append 3f1c2a90
dotnote edit 3f1c2a90
```

`edit` uses `VISUAL`, or `EDITOR` if `VISUAL` is unset. In Neovim, `:w` syncs the note after a short pause without closing the editor; unsaved buffer changes do not sync. For an editor that normally returns immediately, use its wait option, for example `VISUAL='code --wait' dotnote edit 3f1c2a90`. If you edit the same text in both places, Dotnote keeps a conflicted copy instead of overwriting one version.

## Copy a note link or read a field

The first column of `dotnote ls` is a short ID. Use it, the full ID, a unique exact title, or a `dotnote:` link to refer to a note:

```sh
dotnote link 3f1c2a90 --copy
dotnote info 3f1c2a90 --field id
dotnote info 3f1c2a90 --field status
dotnote info 3f1c2a90 --json
dotnote ls --notebook Work --fields id,title,link
```

`link` prints the address; `--copy` puts it on the clipboard using `wl-copy` on Wayland, or `xclip` or `xsel` on X11. Paste the address into an agent chat and ask the agent to read it with [Dotnote MCP](/docs/agents). **A link identifies the note; it doesn’t grant access.** The notebook still needs to be shared.

`info` returns metadata without the note body. `ls --fields` gives tab-separated columns in the specified order, with full IDs. Add `--json` to return just those fields as JSON instead.

## Open a note in the app

`dotnote open` and full [note links](/docs/links) are also supported on **Windows**. A full ID or `dotnote:` link works without enabling terminal commands. Opening by title or short ID needs the Linux terminal command setting.

```sh
dotnote open dotnote:3f1c2a90-5b7d-4e21-9c34-7a1d0e5b6c82
```
