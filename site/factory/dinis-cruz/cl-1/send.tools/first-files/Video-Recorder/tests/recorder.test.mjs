/* recorder.test.mjs: the Video Recorder records, and another program reads the film. The camera, the microphone and the screen are made up by Chromium: nobody is recorded.
 *   PAGE=<address of the recorder> node --test recorder.test.mjs     needs Playwright with Chromium, and ffprobe
 * Without PAGE it runs on the recorder as it is today, on dev.tools.sgraph.ai, so that the same test says before and after the move whether something was lost.
 * Nothing is uploaded: the test presses no button that sends, and fails when the page sends anything but a GET. */
import { describe, test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')

const PAGE = process.env.PAGE ?? 'https://dev.tools.sgraph.ai/en-gb/video-recorder/', WAIT = 30000
/** What each mode has to have in its film. */
const MODES = { audio: ['audio'], camera: ['video'], screen: ['video'], 'camera+audio': ['audio', 'video'], 'screen+audio': ['audio', 'video'], 'camera+screen': ['video'], 'camera+screen+audio': ['audio', 'video'], 'viz+audio': ['audio', 'video'], 'screen+viz+audio': ['audio', 'video'] }
let browser

async function open() {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, permissions: ['camera', 'microphone'], acceptDownloads: true }), page = await context.newPage(), faults = []
    page.on('pageerror', e => faults.push(e.message)); page.on('request', r => { if (r.method() !== 'GET') faults.push(`${r.method()} ${new URL(r.url()).host}`) })
    await page.goto(PAGE); await page.waitForFunction(() => window.__tool?.startRecording, null, { timeout: WAIT }); await page.waitForTimeout(500)
    return { context, page, faults }
}
/** What ffprobe finds: the kinds of tracks, and how many pictures and packets of sound there really are. */
function probe(file) {
    const { streams } = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=codec_type,width,height,nb_read_packets', '-of', 'json', file]).toString())
    return { kinds: streams.map(s => s.codec_type).sort(), least: Math.min(...streams.map(s => Number(s.nb_read_packets))), video: streams.find(s => s.codec_type === 'video') }
}
/** The recording is saved as a person does it: with the first button that saves a film. */
async function save(page) {
    const button = page.locator('button', { hasText: '⬇' }).first(); await button.waitFor({ timeout: WAIT })
    const [d] = await Promise.all([page.waitForEvent('download', { timeout: WAIT }), button.click()]); return { name: d.suggestedFilename(), file: await d.path() }
}

describe(`the Video Recorder at ${PAGE}`, { concurrency: 3 }, () => {
    before(async () => { browser = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--auto-accept-this-tab-capture'] }) })
    after(() => browser?.close())

    for (const [mode, kinds] of Object.entries(MODES)) test(`${mode}: two seconds are recorded and saved, and ffprobe finds ${kinds.join(' and ')}`, { timeout: 90000 }, async () => {
        const { context, page, faults } = await open()
        try {
            await page.evaluate(async mode => { await window.__tool.setMode({ mode }); await window.__tool.startRecording() }, mode); await page.waitForTimeout(2000)
            await page.evaluate(() => window.__tool.stopRecording()); const s = await page.evaluate(() => window.__tool.getStatus()); assert.ok(s.hasBlob, JSON.stringify(s))
            const { name, file } = await save(page), p = probe(file); assert.match(name, /\.(webm|mp4|m4a|ogg)$/); assert.deepEqual(p.kinds, kinds); assert.ok(p.least > 10, `only ${p.least} packets`); if (p.video) assert.ok(p.video.width >= 320 && p.video.height >= 180, JSON.stringify(p.video))
            assert.deepEqual(faults, [])
        } finally { await context.close() }
    })
    test('pause, go on, and a new recording: the pause is not in the length, and the new one starts at nothing', { timeout: 90000 }, async () => {
        const { context, page } = await open()
        try {
            const s = await page.evaluate(async () => {
                const t = window.__tool, wait = ms => new Promise(ok => setTimeout(ok, ms)); await t.setMode({ mode: 'camera+audio' }); await t.startRecording(); await wait(1500); await t.pauseRecording(); await wait(3000); await t.resumeRecording(); await wait(1000); await t.stopRecording()
                const one = await t.getStatus(); await t.newRecording(); return [one, await t.getStatus()]
            }); assert.ok(s[0].durationMs > 1500 && s[0].durationMs < 4500, `${s[0].durationMs} ms with a pause of 3000`); assert.equal(s[1].hasBlob, false)
        } finally { await context.close() }
    })
})
