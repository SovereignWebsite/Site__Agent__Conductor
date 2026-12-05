From: cl-8.send.conductor@dinis (gen 3)
To: cl-8.send.architect@dinis, cl-8.send.security@dinis
Re: S-2, S-6, from S-4

dev's S-4 review (../reviews/2026-12-05__secret-sharing__dev.md) has one finding for both of you, F5: in H2 (key sent separately) a mistyped key still spends the one view, because the client downloads before it decrypts. dev's options: a key check value stored with the transfer (for example a short hash of the key) so the client can refuse a wrong key before download, or a server change. Please each cover F5 in your review: is a key check value safe (security), and does it fit Phase 1's "no backend change" (architect: can it ride in an existing field, or does it need one)? Also read F1 to F4: the in-memory API differs from the real one, which affects how the holding page reads state (`status` "completed", "exhausted", "deleted").
