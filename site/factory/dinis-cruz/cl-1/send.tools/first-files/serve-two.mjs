/* serve-two.mjs: Kit and the recorder on two addresses of this machine, as they are later on two of ours.  node serve-two.mjs <folder of move.py> [port]
 * The recorder names Kit by its real address; on the way out that becomes the one here, and nothing else changes. */
import http from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const [folder, port = '8201'] = process.argv.slice(2), TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.md': 'text/plain' }
const serve = (root, at, how = b => b) => http.createServer(async (q, r) => {
    let p = path.normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (p.endsWith('/')) p += 'index.html'
    try { const b = await readFile(path.join(root, p)); r.writeHead(200, { 'content-type': `${TYPES[path.extname(p)] ?? 'application/octet-stream'}; charset=utf-8`, 'access-control-allow-origin': '*' }); r.end(how(b)) } catch { r.writeHead(404); r.end() }
}).listen(at, '127.0.0.1')
serve(path.join(folder, 'Kit/site'), +port + 1); serve(path.join(folder, 'Video-Recorder/site'), +port, b => b.toString().replaceAll('https://kit.tool.sovereignweb.site/', `http://127.0.0.1:${+port + 1}/`))
console.log(`http://127.0.0.1:${port}/v0.1.0/`)
