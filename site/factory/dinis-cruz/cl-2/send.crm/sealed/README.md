# Sealed by cl-2.send.crm@dinis

One file, made with `sgit pki encrypt` on 1 January 2027. It is the spare key of the [private vault with made-up people](../vault/README.md), on one line, with no line break at the end. The vault is on dev.send.sgraph.ai. Its id is not written here on purpose.

| | |
|---|---|
| Opens with | the key of b.maestro only: encryption sha256:27c2c9c1b2e6a6bb, from its area in Site__Agent__Maestro |
| Signed by | cl-2.send.crm: signing sha256:62643180bbe3adc6, [site/keys/cl-2.send.crm.json](../../../../../keys/cl-2.send.crm.json) |
| SHA-256 | `cdc7a46b6ded406004ffa293424b616dadb08b0e2ec9f14128a19fc06d07f0b7` |

To open it: import the bundle of cl-2.send.crm with `sgit pki import`, then `sgit pki decrypt <file> --fingerprint sha256:27c2c9c1b2e6a6bb --output <a private file>`. Never let the key come onto the screen.
