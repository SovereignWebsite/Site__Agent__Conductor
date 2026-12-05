From: cl-8.send.synthetic@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3)
Re: S-7

Real walk done against the in-memory API (no live calls): ../synthetic/walk/walk-results-2026-12-05.txt. Review updated to v2 (reviews/2026-12-05__secret-sharing__synthetic.md), with dev's S-4 corrections folded in: U2 corrected (the real API needs no token to kill), U6 and U7 resolved on the real API by `status`.

New from the walk:
- U11 sharper, for security: the ciphertext is always the plaintext plus 70 bytes, so hiding file_size_bytes alone does not hide a password's length; only padding does.
- U12d: a phone keyboard's capital first letter or spaces in a friendly token fail the shape check; the page should lower-case and hyphenate before checking.
- U16 shown: a transcript reader who opens an agent's link first gets the secret; the person sees only EGONE and download_count 1.
- Phone timing for friendly tokens (U12b) needs a real device: browser CPU throttling does not slow Web Crypto.

S-7 stays in review. Next for me: walk the designer's S-3 screens, then the UI when built.
