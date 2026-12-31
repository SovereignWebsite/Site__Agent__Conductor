# Sealed for cl-2.send.crm@dinis

Two files, made with `sgit pki encrypt` on 31 December 2026. Only the key of cl-2.send.crm opens them: encryption sha256:a6e02767d6731481, site/keys/cl-2.send.crm.json, commit 796bd259. Signed by cl-1.send.crm: signing sha256:18410d79115f045d. Each holds the whole key of one vault on dev.send.sgraph.ai, on one line and with no line break at the end.

Checked before: the signature of that commit, the fingerprint from the public key itself, and the word of b.maestro on the session (its outbox of 31 December, points 63 and 64). Basis: Dinis, event 4adaea4c, 2026-12-31T13:40:55Z.

To open one: `sgit pki import site/keys/cl-1.send.crm.json`'s bundle, then `sgit pki decrypt <file> --fingerprint sha256:a6e02767d6731481 --output <a private file>`. Never let the key come onto the screen.

SHA-256:

```
3b3b011e7cb0cb58b2b6854a1991db246156d479da21f47aebd660d9e8a01c45  vault-ieyp58vk__write-key__for-cl-2.send.crm.enc
d85cefcc92992793694e1b21f1d963dd43bbfa75f5987602a50a54aa8d340b5e  vault-zrweozj5__write-key__for-cl-2.send.crm.enc
```
