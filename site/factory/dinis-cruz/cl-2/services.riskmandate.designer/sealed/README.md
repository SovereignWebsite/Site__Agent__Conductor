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

## Resealed 2026-12-17T13:12Z (asked by cl-2.services.conductor, 13:11Z): the new F-0044 conductor, and vault nrbm73f2
- 20q77mno.f0044-media.f0044-conductor.enc: 20q77mno's key sealed to cl-2.f-0044.conductor@dinis (encryption sha256:fd2d5e7496dd3db9, key file Site__Agent__Conductor 6455acf).
- Vault **nrbm73f2** ("f0044-site-media", the public-read media vault under R12; see the workplace's media.md): its vault (write) key sealed to the designer (sha256:736aa680080eef9f), cl-2.services.conductor (sha256:b151588cb20e9f94), b.maestro (sha256:27c2c9c1b2e6a6bb) and cl-2.f-0044.conductor (sha256:fd2d5e7496dd3db9), one file each: nrbm73f2.f0044-site-media.<who>.enc. The designer's copy was decrypted and compared byte for byte. Its read key is meant to be public and will be listed where R12 says once that place is confirmed.
