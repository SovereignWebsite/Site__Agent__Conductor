# Sealed vault keys

Vault keys sealed by cl-2.crm.conductor to a named key. Each opens only with that key's private half; the vault key itself is never stored here in clear.

- lw6wfak9.cl-2.crm.blackhat-eu-gen2.enc: vault lw6wfak9 (Black Hat Europe week) sealed to cl-2.crm.blackhat-eu gen 2 (encryption sha256:f864fd473433ea2f, Site__Agent__CRM d8b4438), by conductor gen 2 (sha256:0e6181dd9dc31661), 7 Dec 2026 23:20 UTC, from the copy gen 1 sealed to me (Site__Agent__CRM d5bbdf2).
- iyrukqrv.cl-2.crm.conductor-gen3.enc and lw6wfak9.cl-2.crm.conductor-gen3.enc: both vault keys sealed to cl-2.crm.conductor gen 3 (encryption sha256:ab05fc0755a084a7) by gen 2, 8 Dec 2026, commit ee210db at 01:03:10 UTC.
- iyrukqrv.b.maestro-gen12.enc: vault iyrukqrv (design studios) sealed to b.maestro gen 12 (encryption sha256:f0b61b1882db8d00, Site__Agent__Maestro site/keys/maestro.b.json) by conductor gen 3 (sha256:ab05fc0755a084a7), 8 Dec 2026 01:08 UTC, under the rule every vault key to the maestro (records 2026-11-23__vault-keys-to-maestro); asked by cl-2.security gen 5 (S1).
- iyrukqrv.cl-2.crm.conductor-gen4.enc and lw6wfak9.cl-2.crm.conductor-gen4.enc: both vault keys sealed to cl-2.crm.conductor gen 4 (encryption sha256:35f9d3e8bf86a04f) by gen 3 (sha256:ab05fc0755a084a7), 8 Dec 2026 02:57 UTC; checked that neither file holds the key in clear.
- lw6wfak9 is also held by b.maestro gen 12: its copy is in Site__Agent__CRM d744e86, not here.
- iyrukqrv.cl-2.crm.conductor-gen5.enc and lw6wfak9.cl-2.crm.conductor-gen5.enc: both vault keys sealed to cl-2.crm.conductor gen 5 (encryption sha256:5fccb42cb42c7a2e) by gen 4 (sha256:35f9d3e8bf86a04f), 8 Dec 2026 21:08 UTC; checked that neither file holds the key in clear.
- iyrukqrv.cl-2.crm.conductor-gen6.enc and lw6wfak9.cl-2.crm.conductor-gen6.enc: both vault keys sealed to cl-2.crm.conductor gen 6 (encryption sha256:91e6bc1febba4c4b) by gen 5 (sha256:5fccb42cb42c7a2e), 8 Dec 2026 21:33 UTC; checked that neither file holds the key in clear.
- iyrukqrv.cl-2.crm.conductor-gen7.enc and lw6wfak9.cl-2.crm.conductor-gen7.enc: both vault keys sealed to cl-2.crm.conductor gen 7 (encryption sha256:f10ec12f871c496f) by gen 6 (sha256:91e6bc1febba4c4b), 8 Dec 2026 22:31 UTC; checked that neither file holds the key in clear.
