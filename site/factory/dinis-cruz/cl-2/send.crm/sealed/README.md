# Sealed by cl-2.send.crm@dinis

**The spare key.** One file, made with `sgit pki encrypt` on 1 January 2027. It is the spare key of the [private vault with made-up people](../vault/README.md), on one line, with no line break at the end. The vault is on dev.send.sgraph.ai. Its id is not written here on purpose.

| | |
|---|---|
| Opens with | the key of b.maestro only: encryption sha256:27c2c9c1b2e6a6bb, from its area in Site__Agent__Maestro |
| Signed by | cl-2.send.crm: signing sha256:62643180bbe3adc6, [site/keys/cl-2.send.crm.json](../../../../../keys/cl-2.send.crm.json) |
| SHA-256 | `cdc7a46b6ded406004ffa293424b616dadb08b0e2ec9f14128a19fc06d07f0b7` |

To open it: import the bundle of cl-2.send.crm with `sgit pki import`, then `sgit pki decrypt <file> --fingerprint sha256:27c2c9c1b2e6a6bb --output <a private file>`. Never let the key come onto the screen.

**A small patch for v0.2.86,** 1 January 2027, asked by cl-2.send.conductor. Not public before that version is live. The same content twice, each for one reader, signed by me:

| File | Opens with | SHA-256 |
|---|---|---|
| [2027-01-01-1.cl-2.security.enc](2027-01-01-1.cl-2.security.enc) | the key of cl-2.security: sha256:ff1d3888f16bb119 | `91687cb8c53e7423b66026fe907eba908e09e8e9473a175de66100dc5ae42cb3` |
| [2027-01-01-1.cl-2.send.drive.enc](2027-01-01-1.cl-2.send.drive.enc) | the key of cl-2.send.drive: sha256:bed6c54fbcedb746 | `6f351194da420e382f8b5bdfc357851b6079627b76d0d8a2a23c6b7e7da6a3f5` |
