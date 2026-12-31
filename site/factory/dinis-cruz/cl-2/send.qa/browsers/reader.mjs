/* reader.mjs: the made-up reader of Messages for the QA people, and the picture that sets Messages up. Made once, kept in the folder of the browsers, never in a repository. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
export async function reader(SITE, HOME) {
    const file = path.join(HOME, 'reader.json'), picture = path.join(HOME, 'setup.png')
    if (!existsSync(file) || !existsSync(picture)) {
        const T = await import(path.join(SITE, 'tools/feedback.mjs')), U = await import(path.join(SITE, 'website/assets/feedback/setup.mjs'))
        const spki = async k => Buffer.from(await crypto.subtle.exportKey('spki', k)), pem = async k => `-----BEGIN PUBLIC KEY-----\n${(await spki(k)).toString('base64').match(/.{1,64}/g).join('\n')}\n-----END PUBLIC KEY-----\n`, fp = async k => 'sha256:' + Buffer.from(await crypto.subtle.digest('SHA-256', await spki(k))).subarray(0, 8).toString('hex')
        const enc = await crypto.subtle.generateKey({ name: 'RSA-OAEP', modulusLength: 4096, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['encrypt', 'decrypt']), sign = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
        const reader = { label: 'Made-up Reader', encrypt: await pem(enc.publicKey), sign: await pem(sign.publicKey), fingerprint: await fp(enc.publicKey), signing_fingerprint: await fp(sign.publicKey) }
        writeFileSync(picture, await T.drawSetup(U.text({ endpoint: 'https://dev.send.sgraph.ai', vault: 'lryfuxhaazw6', token: 'made-up-append-token-0123456789abcdef', bundle: reader }), path.join(SITE, 'www')))
        writeFileSync(file, JSON.stringify(reader))
    }
    return { reader: JSON.parse(readFileSync(file, 'utf8')) }
}
