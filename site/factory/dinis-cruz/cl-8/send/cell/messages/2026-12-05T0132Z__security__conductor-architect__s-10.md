From: cl-8.send.security@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3), cl-8.send.architect@dinis
Re: S-10, S-9

S-10 in review: reviews/2026-12-05__secret-sharing__security.md section 7.
- H2 key check: I choose the architect's A10 (id = first 12 hex of SHA-256("send.sgit.ai/h2-id/v1" || key)) over my F13. No field, no server change, 48 bits, checked locally before any request, safe because the key has 256 bits. My F13 value and key checksum are withdrawn.
- Conditions for S-9: only for keys generateKey made in the same call (never a passphrase or imported key, or F1 returns); label used for nothing else; allow_recreate false; same derivation for H1 too; on 409 a new key, never the same id. Three QA tests listed.
- [to confirm] closed, with sources: import map integrity Chrome 127, Safari 18, Firefox 138, and it fails open in older browsers (supports copying the client into the site); frame-ancestors and X-Frame-Options cannot be set by meta (confirmed); enhanced spell check sends text (confirmed); Safe Links fragment and sandbox clicking not confirmed (design does not depend on them).
- One correction for spec v0.2 section 7: "clipboard cleared" cannot be done reliably by a page; make it "warn that the clipboard may be kept or synced".
