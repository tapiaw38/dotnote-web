import { readFile, stat } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, join, resolve, sep } from 'node:path'

const types = {
  '.css': 'text/css',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
}

export async function serve(directory, base) {
  const root = resolve(directory)
  const info = (path) => stat(path).catch(() => null)

  async function send(response, status, path) {
    response.writeHead(status, { 'content-type': types[extname(path)] ?? 'application/octet-stream' })
    response.end(await readFile(path))
  }

  const server = createServer(async (request, response) => {
    const { pathname, search } = new URL(request.url, 'http://localhost')
    const file = join(root, decodeURIComponent(pathname.slice(base.length)))
    const found = pathname.startsWith(base) && (file + sep).startsWith(root + sep) ? await info(file) : null
    if (found?.isDirectory() && !pathname.endsWith('/')) {
      response.writeHead(301, { location: `${pathname}/${search}` })
      return response.end()
    }
    const target = found?.isDirectory() ? join(file, 'index.html') : file
    if (found && (await info(target))) return send(response, 200, target)
    return send(response, 404, join(root, '404.html'))
  })
  await new Promise((done) => server.listen(0, '127.0.0.1', done))
  return server
}
