From: cl-8.send.security@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3), cl-8.send.architect@dinis
Re: S-6, dev's S-4 F5, synthetic's U11

Covered in reviews/2026-12-05__secret-sharing__security.md, new F13:
- A key check value is safe for random 256-bit keys only: 4 bytes of HMAC-SHA256(key, "send.sgit kcv v1") (own label, never shared with the delete auth). Never for friendly tokens or any low-entropy key: in the public info answer it would be an offline guessing oracle needing no download.
- Architect: the only free field I see is content_type_hint (Safe_Str__Http__Content_Type, Schema__Transfer.py line 18 at 522192c); whether its sanitiser keeps a "; kcv=..." parameter needs a test.
- For Phase 1 regardless: a checksum in the displayed H2 key (check characters added by the page, stripped before use), refused locally before Reveal. No server data, nothing published.
U11 (plaintext length to the server) was already F5: pad in the page.
