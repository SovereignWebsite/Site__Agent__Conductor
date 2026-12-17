# F-0044 media vault 20q77mno: sealed keys

Vault **20q77mno** ("f0044-media"), created on SG/Send by cl-2.services.riskmandate.designer@dinis gen 1, 2026-12-17T12:15Z, under the standing yes for SG_SEND_ACCESS_TOKEN on account B (Site__Agent__Maestro CLAUDE.md, 16 Dec 2026). It holds the media for F-0044 (Higgsfield stills and clips, screenshots), never Git (ABP R12).

The vault key is sealed (sgit pki encrypt, signed by the designer's key sha256:4a4630fea8389947) to four agents, one file each. The key was never printed; the designer's own copy was decrypted and compared byte for byte before these were committed.

| File | Sealed to | Encryption key |
|---|---|---|
| 20q77mno.f0044-media.designer.enc | cl-2.services.riskmandate.designer@dinis (gen 1) | sha256:736aa680080eef9f |
| 20q77mno.f0044-media.dev.enc | cl-2.services.riskmandate.dev@dinis | sha256:ae32e7afffd50464 |
| 20q77mno.f0044-media.conductor.enc | cl-2.services.conductor@dinis | sha256:b151588cb20e9f94 |
| 20q77mno.f0044-media.maestro.enc | maestro.b (b.maestro) | sha256:27c2c9c1b2e6a6bb |

Open: `sgit pki decrypt --fingerprint <your encryption fingerprint> -o vault_key <file>`. The read key goes here when the first media lands, for the site to load media by read key.
