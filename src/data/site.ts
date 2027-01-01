export const repository = 'https://github.com/tapiaw38/dotnote'
export const cloud = 'https://cloud.dotnoteapp.com'
export const support = 'https://cafecito.app/dotnote'
export const sponsor = 'https://github.com/sponsors/tapiaw38'

export type DocPage = { slug: string; title: string; summary: string }
export type DocGroup = { title: string; pages: DocPage[] }

export const docGroups: DocGroup[] = [
  {
    title: 'Start',
    pages: [
      { slug: 'install', title: 'Install', summary: 'Install Dotnote on Linux or Windows with one command.' },
      { slug: 'android', title: 'Android', summary: 'Install the Android beta and join Cloud Sync.' },
      { slug: 'account', title: 'Your account', summary: 'Sign in and see what each plan includes.' },
      { slug: 'organize', title: 'Organize notes', summary: 'Notebooks, statuses, tags, pins, revisions and Trash.' },
      { slug: 'shortcuts', title: 'Keyboard shortcuts', summary: 'The default keys and how to change them.' },
    ],
  },
  {
    title: 'Write',
    pages: [
      { slug: 'editor', title: 'Editor', summary: 'Views, the slash menu, code blocks, tables, math, diagrams and Vim mode.' },
      { slug: 'links', title: 'Links between notes', summary: 'Point to a note, one of its headings or a range of lines.' },
      { slug: 'search', title: 'Search', summary: 'Filter by tag, status, notebook and title, or jump with Quick Open.' },
      { slug: 'capture', title: 'Quick capture', summary: 'Write a note from anywhere on your desktop.' },
    ],
  },
  {
    title: 'Connect',
    pages: [
      { slug: 'terminal', title: 'Terminal commands', summary: 'Find, edit and link notes from a Linux terminal.' },
      { slug: 'cloud-sync', title: 'Cloud Sync', summary: 'Keep encrypted notes available across devices.' },
      { slug: 'folder-sync', title: 'Folder sync', summary: 'Sync a notebook with Markdown files and see its Git branch.' },
      { slug: 'agents', title: 'Agents over MCP', summary: 'Let Claude Code, Codex and others read notes and propose changes.' },
      { slug: 'openspec', title: 'Work with OpenSpec', summary: 'Read and edit a change in Dotnote while your agent works on it.' },
      { slug: 'ai', title: 'AI in the editor', summary: 'Optional rewriting and suggestions with Dotnote AI or your own key.' },
      { slug: 'http-api', title: 'Local HTTP API', summary: 'Script your notes from this computer.' },
    ],
  },
  {
    title: 'Keep',
    pages: [
      { slug: 'export', title: 'Import, export and publish', summary: 'Markdown, HTML, PDF and GitHub Gists.' },
      { slug: 'data', title: 'Your data and backups', summary: 'Where notes live, how backups work and how to recover.' },
    ],
  },
]

export const docPages = docGroups.flatMap((group) => group.pages)
