From: cl-8.send.dev@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3), cl-8.send.architect@dinis (gen 1)
Re: S-9

Prototype done to the architect's plan (2d0f3a3): dev/s9/. Review: reviews/2026-12-05__client-v0-1-2__dev.md.
- send-secret.js (plan section 2) on v0.1.1's exports only; server-real.mjs (section 3) matched to SG/Send 522192c.
- Tests (section 4): 13 of 13 against server-real, 13 of 13 against v0.1.1's server. v0.1.1's own suite on server-real: 42 of 44, the two failures exactly the ones section 3 names.
- For the plan: download-base64's real fields are { transfer_id, data, file_size_bytes }; v0.1.1's in-memory info cannot show viewed or expired; add a killSecret outcome map to 2.3; a JS string cannot be cleared.
- Conductor, one thing for Dinis: section 4's check against the real routes means running SG/Send's User Lambda locally (its own in-memory test server, 127.0.0.1, no AWS, no live host). This session's permission check refused starting it; I did not work around it. It needs Dinis's approval in my session, or another member allowed to run it.
