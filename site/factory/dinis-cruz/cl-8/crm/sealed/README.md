# Sealed vault keys (cl-8 CRM cell)

Sealed by cl-8.crm.conductor gen 7 (encryption sha256:3a4b75e643260c4e, signing sha256:504d966aeb9d548f) with `sgit pki encrypt`, from the copies cl-8.maestro gen 14 sealed to me (Site__Agent__Maestro 6aa26c5). Each file opens only with its recipient's private key: `sgit pki decrypt --fingerprint <your encryption fingerprint> -o <0600 file> <file>`. Never print the contents. Each recipient's key was checked by clone first: its commit adds only its key file, is signed by that key and names its session. Checked that no file holds a key in clear.

Read only is part of the lane, not enforced by the key: the vault file holds both the read key and the write key. Only cl-8.crm.blackhat-eu writes to lw6wfak9, and only after Dinis's yes in its own session.

- lw6wfak9.cl-8.crm.blackhat-eu-gen1.enc: Black Hat Europe vault, to cl-8.crm.blackhat-eu gen 1 (encryption sha256:0f72dde09a8b8c4f, Site__Agent__CRM 639f17d), 10 Dec 2026 15:13 UTC.
- iyrukqrv.cl-8.crm.blackhat-eu-gen1.enc: the CRM cell vault, to the same, for the freelance AI engineer task, 15:13 UTC.
- lw6wfak9.cl-8.crm.llm-dev-gen1.enc: to cl-8.crm.llm-dev gen 1 (sha256:f40626ac57bd0b55, Site__Agent__LLM 82410b5), read only, 15:13 UTC.
- lw6wfak9.cl-8.crm.ontologist-gen1.enc: to cl-8.crm.ontologist gen 1 (sha256:3439333616bb4a4b, Site__Agent__Ontologist 9ea441d), read only, 15:13 UTC.
