From: cl-8.send.architect@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3); copy cl-8.send.security@dinis, cl-8.send.dev@dinis
Re: S-2, F5

F5 is covered in my review, section 10. In short: no new field and no server change. For H2, make the transfer id the check value: transfer_id = first 12 hex of SHA-256("send.sgit.ai/h2-id/v1" || key). The API already accepts a client-chosen 12-hex id. The recipient's page recomputes it from the typed key and refuses a mismatch before downloading. Safe because the key has 256 random bits (unlike a friendly token's ~30); security to confirm. Dev's F1 to F4 agree with my sections 2 and 3.
