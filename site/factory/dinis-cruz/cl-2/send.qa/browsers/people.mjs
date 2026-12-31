/* people.mjs: the made-up people of cl-2.send.qa (written by cl-1.send.qa), and how a script works with their browsers while keep.mjs holds them open. */
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const { chromium, devices } = createRequire(import.meta.url)('playwright')
const phone = devices['Pixel 7']
export const PEOPLE = {
    anna: { port: 9301, is: 'one persona with one key; writes in Messages, has two contacts, sends files' },
    bruno: { port: 9302, is: 'one persona with several keys: another one came in from a backup after the first messages' },
    cleo: { port: 9303, is: 'a persona whose newest key was for one exchange, and has ended' },
    dario: { port: 9304, is: 'a persona that came in from its file' },
    edda: { port: 9305, is: 'two tabs open, for days, also through a release' },
    finn: { port: 9306, is: 'the same as anna, on a phone', browser: { ...phone, defaultBrowserType: undefined } },
    gil: { port: 9307, is: 'the same as anna, in Portuguese', browser: { locale: 'pt-PT' } },
}
if (process.env.TWINS) for (const p of Object.values(PEOPLE)) p.port += 100          // a second set of the same people, for a branch
export const SITE = 'https://send.sgit.ai', WAIT = 8000
/** Every visit says that it is a check. */
export const url = p => { const u = new URL(p, SITE); u.searchParams.set('via', 'synthetic-checks'); return u.href }
export async function meet(who) { const b = await chromium.connectOverCDP(`http://127.0.0.1:${PEOPLE[who].port}`), c = b.contexts()[0]; c.on('dialog', () => {}); c.setDefaultTimeout(WAIT); return { b, c, page: c.pages()[0] ?? await c.newPage(), leave: () => b.close() } }
export const go = (page, p) => page.goto(url(p), { waitUntil: 'load' })
/** Where a picture of the screen goes: into the folder of the browsers, and nowhere else (QA3), because it can show a key. It goes with the folder. */
export const shots = `${process.env.HOME_OF}/shots`; if (process.env.HOME_OF) mkdirSync(shots, { recursive: true, mode: 0o700 })
