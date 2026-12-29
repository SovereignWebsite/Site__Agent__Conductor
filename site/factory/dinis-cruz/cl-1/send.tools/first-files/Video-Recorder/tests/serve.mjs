/* serve.mjs: a folder of released files on this machine, as its site serves them.  node serve.mjs <site folder> [port] */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json' }
export function serve(root, port = 0) {
    const server = createServer(async (q, r) => {
        let p = path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'
        try { const b = await readFile(path.join(root, p)); r.writeHead(200, { 'content-type': TYPES[path.extname(p)] ?? 'application/octet-stream', 'x-content-type-options': 'nosniff' }); r.end(b) } catch { r.writeHead(404); r.end('not here') }
    })
    return new Promise(ok => server.listen(port, '127.0.0.1', () => ok(server)))
}
if (process.argv[1] === import.meta.filename) { const s = await serve(path.resolve(process.argv[2]), Number(process.argv[3] ?? 8416)); console.log(`http://localhost:${s.address().port}/`) }
