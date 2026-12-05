/* S-7 real walk, by cl-8.send.synthetic@dinis (gen 1), 5 Dec 2026: the personas' journeys against the published
 * client api.send.sgit.ai v0.1.1 and its in-memory SG/Send API (SGit-AI__Website__Send__API 1c9056b). No live calls:
 * the only hosts are in-memory servers on 127.0.0.1. Every secret is a placeholder.
 *   SEND_API_RELEASE=<clone>/releases/v0.1.1 node walk.mjs
 * Prints one line per step: journey, persona, what happened. Covers what S-4 (dev) did not. */
import path from 'node:path'
import fs from 'node:fs'
import os from 'node:os'
import { pathToFileURL } from 'node:url'
const REL = process.env.SEND_API_RELEASE
if (!REL) throw new Error('set SEND_API_RELEASE')
const imp = p => import(pathToFileURL(path.join(REL, p)).href)
const { startServer } = await imp('tests/server.mjs')
const { SendTransfers } = await imp('send/send-transfers.js')
const fr = await imp('send/send-friendly.js')
const link = await imp('send/send-link.js')

const enc = s => new TextEncoder().encode(s), dec = b => new TextDecoder().decode(b)
const out = []; const say = (j, who, what) => { const l = `${j.padEnd(4)} ${who.padEnd(3)} ${what}`; out.push(l); console.log(l) }
const err = async p => { try { await p; return 'ok' } catch (e) { return `${e.code} ${e.status ?? ''}`.trim() } }
const OPEN = 'https://send.sgit.ai/open/'

const s = await startServer(), s2 = await startServer()
const P1 = new SendTransfers({ endpoint: s.base, accessToken: s.token })
const P2 = new SendTransfers({ endpoint: s.base })
const day = () => Date.now() + 24 * 3600e3, hour = () => Date.now() + 3600e3

// U1: P1 with no access token
say('H1', 'P1', `create without an access token: ${await err(new SendTransfers({ endpoint: s.base }).send({ bytes: enc('PLACEHOLDER-printer-pass'), maxDownloads: 1, expiresAt: day() }))}`)

// U11: does the server learn the secret's length?
for (const secret of ['PLACEHOLDER-a', 'PLACEHOLDER-printer-pass-much-longer-one']) {
    const r = await P1.send({ bytes: enc(secret), maxDownloads: 1, expiresAt: day(), meta: { kind: 'secret' } })
    const i = await P2.info(r.transferId), stored = s.transfers.get(r.transferId).payload.length
    say('H1', 'P2', `secret of ${secret.length} chars: info.file_size_bytes=${i.file_size_bytes}, stored ciphertext ${stored} bytes`)
}

// U16 and U9: the link sits in a transcript; a reader opens it first; then the person
{
    const r = await P1.send({ bytes: enc('PLACEHOLDER-sk_test_0000'), maxDownloads: 1, expiresAt: hour(), revocable: true })
    const l = link.transferLink({ openUrl: OPEN, transferId: r.transferId, key: r.keyString })
    say('A1', 'P4', `link printed to the transcript: ${l.length} chars, carries id and key (fragment kind: ${link.parseFragment(l).kind}, key ${link.parseFragment(l).key ? 'present' : 'absent'})`)
    const reader = new SendTransfers({ endpoint: s.base })
    const p = link.parseFragment(l)
    say('A1', 'xx', `a transcript reader opens it first: ${dec((await reader.receive({ transferId: p.transferId, keyString: p.key })).bytes) === 'PLACEHOLDER-sk_test_0000' ? 'gets the secret' : 'fails'}`)
    say('A1', 'P5', `the person opens it: ${await err(P2.receive({ transferId: p.transferId, keyString: p.key }))}; info.download_count=${(await P2.info(p.transferId)).download_count} (only sign it was not them)`)
}

// U12c: friendly-token limits are not enforced by the client
{
    const t = fr.newFriendlyToken()
    const r = await err(P1.send({ bytes: enc('PLACEHOLDER-x'), friendlyToken: t, maxDownloads: 0, expiresAt: 0 }))
    const i = r === 'ok' ? await P2.info(await fr.deriveTransferId(t)) : {}
    say('H3', 'P1', `friendly token with unlimited views and no expiry: ${r} (max_downloads=${i.max_downloads}, expires_at=${i.expires_at})`)
}

// U13: P2 mistypes the token in three ways
{
    const t = 'river-cloud-3847'
    await P1.send({ bytes: enc('PLACEHOLDER-wifi'), friendlyToken: t, maxDownloads: 1, expiresAt: hour() })
    for (const typo of ['river-cloud-3874', 'River-Cloud-3847', 'river cloud 3847']) {
        say('H3', 'P2', `types "${typo}": valid shape ${fr.isFriendlyToken(typo)}; ${fr.isFriendlyToken(typo) ? await err(P2.receive({ friendlyToken: typo })) : 'page must refuse before any call'}`)
    }
    say('H3', 'P2', `info after the typos: download_count=${(await P2.info(await fr.deriveTransferId(t))).download_count}`)
    say('H3', 'P2', `then the right token with spaces around it (trimmed by the client): ${await err(P2.receive({ friendlyToken: ' ' + t + ' ' }))}`)
}

// U4 from P2's side, key read over the phone with one wrong case
{
    const r = await P1.send({ bytes: enc('PLACEHOLDER-printer-pass'), maxDownloads: 1, expiresAt: day() })
    const k = r.keyString, i = k.search(/[a-z]/), wrong = k.slice(0, i) + k[i].toUpperCase() + k.slice(i + 1)
    say('H2', 'P2', `key with one letter in the wrong case: ${await err(P2.receive({ transferId: r.transferId, keyString: wrong }))}; then the right key: ${await err(P2.receive({ transferId: r.transferId, keyString: k }))}`)
}

// U18: the agent downloads, then its file write fails: the view is spent
{
    const r = await P1.send({ bytes: enc('PLACEHOLDER-api-key'), maxDownloads: 1, expiresAt: hour() })
    const P4 = new SendTransfers({ endpoint: s.base })
    let res
    try { const got = await P4.receive({ transferId: r.transferId, keyString: r.keyString }); fs.writeFileSync('/nonexistent-dir/key', got.bytes); res = 'written' }
    catch (e) { res = `write failed (${e.code})` }
    say('A2', 'P4', `receive then write to a bad path: ${res}; retry: ${await err(P4.receive({ transferId: r.transferId, keyString: r.keyString }))}`)
}

// U21: sent through one server, opened with another server setting
{
    const r = await P1.send({ bytes: enc('PLACEHOLDER-printer-pass'), maxDownloads: 1, expiresAt: day() })
    say('H1', 'P2', `link opened with a different server setting: ${await err(new SendTransfers({ endpoint: s2.base }).info(r.transferId))}`)
}

// U15: three views, three readers
{
    const r = await P1.send({ bytes: enc('PLACEHOLDER-team-pass'), maxDownloads: 3, expiresAt: day() })
    for (let n = 1; n <= 4; n++) say('H1', `R${n}`, `reader ${n}: ${await err(P2.receive({ transferId: r.transferId, keyString: r.keyString }))}`)
    const i = await P2.info(r.transferId)
    say('H1', 'P1', `sender sees: download_count=${i.download_count}, max_downloads=${i.max_downloads}; nothing says who`)
}

// Server log check for this whole walk
const blob = JSON.stringify(s.log)
say('all', '--', `server log mentions a placeholder secret: ${/PLACEHOLDER/.test(blob)}`)
await s.close(); await s2.close()
fs.writeFileSync(path.join(path.dirname(new URL(import.meta.url).pathname), `walk-results-${new Date().toISOString().slice(0, 10)}.txt`),
  `S-7 walk, ${new Date().toISOString()}, node ${process.version}, client v0.1.1 at 1c9056b, in-memory API only\n` + out.join('\n') + '\n')
