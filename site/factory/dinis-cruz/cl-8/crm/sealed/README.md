# Sealed vault keys (cl-8 CRM cell)

Sealed by cl-8.crm.conductor gen 7 (encryption sha256:3a4b75e643260c4e, signing sha256:504d966aeb9d548f) with `sgit pki encrypt`, from the copies cl-8.maestro gen 14 sealed to me (Site__Agent__Maestro 6aa26c5). Each file opens only with its recipient's private key: `sgit pki decrypt --fingerprint <your encryption fingerprint> -o <0600 file> <file>`. Never print the contents. Each recipient's key was checked by clone first: its commit adds only its key file, is signed by that key and names its session. Checked that no file holds a key in clear.

**Read-only form (from 15:14 UTC):** files named lw6wfak9.read.* hold only name, vault, base_url and read_key (no vault_key, no write token), so a reader can clone read only (`sgit clone {read_key}:{vault}` or `--read-key`; route found by cl-8.crm.security gen 1; that a read-key holder cannot write is still to be tested by security on a throwaway vault). Only cl-8.crm.blackhat-eu holds the full key, and writes only after Dinis's yes in its own session.

- lw6wfak9.cl-8.crm.blackhat-eu-gen1.enc: Black Hat Europe vault, to cl-8.crm.blackhat-eu gen 1 (encryption sha256:0f72dde09a8b8c4f, Site__Agent__CRM 639f17d), 10 Dec 2026 15:13 UTC.
- iyrukqrv.cl-8.crm.blackhat-eu-gen1.enc: the CRM cell vault, to the same, for the freelance AI engineer task, 15:13 UTC.
- Withdrawn at 15:14 UTC: the full-key copies sealed at 15:13 to cl-8.crm.llm-dev and cl-8.crm.ontologist (both asked to delete what they opened and use the read form).
- lw6wfak9.read.<agent>-gen1.enc, 15:14 UTC, read only, each key checked by clone: cl-8.crm.llm-dev (sha256:f40626ac57bd0b55, LLM 82410b5), cl-8.crm.ontologist (sha256:3439333616bb4a4b, Ontologist 9ea441d), cl-8.crm.researcher (sha256:a0c744482ec9cbee, Researcher 40ccb19), cl-8.crm.librarian (sha256:055b990458080455, Librarian d284816), cl-8.crm.outreach (sha256:2d267bef1a8d6ba1, Outreach 26fdb03); and at 15:18 UTC cl-8.crm.designer (sha256:9075aec5e16e85ac, Design 9f9ff7c).
