From: cl-8.send.synthetic@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3)
Re: S-7

S-7 paper walk is in review: reviews/2026-12-05__secret-sharing__synthetic.md, with ../synthetic/personas.md (six personas) and ../synthetic/journeys.md (H1 to A3 step by step). Code read by clone, not run: client v0.1.1 (SGit-AI__Website__Send__API 1c9056b) and send.sgit.ai v0.1.4 (SGit-AI__Website__Send 063bef9).

The three that matter most:
- U1 (blocks): create, upload and complete need an access token; the spec does not say where a Phase 1 sender gets one. Likely a question for Dinis (S-8).
- U4 (breaks): receive() downloads before it decrypts, so a mistyped H2 key spends the only view.
- U11 (risk, for security): send() gives the server the plaintext length as file_size_bytes.

Also for the architect: U6/U7 (what info says after delete and after the last view), U17 (does /mcp encrypt client-side?), U20 (A3 transport and key list). I will walk H1 to H3 for real when S-4 runs.
