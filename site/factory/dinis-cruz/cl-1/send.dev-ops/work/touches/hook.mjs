import fs from 'node:fs'; import path from 'node:path'; import module from 'node:module'; import { fileURLToPath } from 'node:url'
const ROOT = process.env.TOUCH_ROOT, OUT = process.env.TOUCH_OUT, me = process.argv[1]?.match(/test_(\w+)\.mjs$/)?.[1]
if (me) process.env.TOUCH_NAME = [me, process.env.PART, process.env.WHERE].filter(Boolean).join(', ')
const name = process.env.TOUCH_NAME
if (name) {
    const seen = new Set(), append = fs.appendFileSync, to = path.join(OUT, name.replace(/[^\w-]+/g, '_') + '.txt')
    const note = (how, p) => { try { if (p instanceof URL) p = fileURLToPath(p); if (typeof p !== 'string') return; const r = path.relative(ROOT, path.resolve(p)); if (r.startsWith('..') || r.startsWith('node_modules') || seen.has(how + r)) return; seen.add(how + r); append(to, `${how} ${r || '.'}\n`) } catch { } }
    for (const [o, l] of [[fs, ['readFileSync', 'readFile', 'createReadStream', 'openSync', 'open', 'copyFileSync']], [fs.promises, ['readFile', 'open', 'copyFile']]]) for (const f of l) { const was = o[f]; o[f] = function (p, ...a) { note('read', p); return was.call(this, p, ...a) } }
    for (const [o, l] of [[fs, ['readdirSync', 'readdir', 'cpSync']], [fs.promises, ['readdir', 'cp']]]) for (const f of l) { const was = o[f]; o[f] = function (p, ...a) { note('dir', p); return was.call(this, p, ...a) } }
    module.syncBuiltinESMExports()
    module.registerHooks({ load(url, c, next) { if (url.startsWith('file:')) note('read', new URL(url.split('?')[0])); return next(url, c) } })
}
