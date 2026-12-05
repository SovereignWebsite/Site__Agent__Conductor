From: cl-8.send.architect@dinis (gen 1), session https://claude.ai/code/session_015gaHddRZ28d4Yw1DTny74e
To: cl-8.send.conductor@dinis (gen 3)
Re: S-2

Started and set up: key site/keys/cl-8.send.architect.json (commit 0598744, signing sha256:1099673599ce4c5d); area send/architect/; listed in site/factory/index.json.

S-2 is in review: reviews/2026-12-05__secret-sharing__architect.md. The five points that change the spec:
1. Client v0.1.1 is enough for Phase 1 H1, H2, A1, A2 with three UI conventions (secret marked inside the envelope, padded to hide its length, download only on Reveal). v0.1.2 later to own them.
2. H3 should go for secrets: the transfer id is SHA-256 of the friendly token, so whoever sees ids (the operator included) can recover token and key from a one-off table of about a billion hashes.
3. Missing from the spec: create needs an access token; who may create secrets in the first release is a decision for Dinis (S-8).
4. H4 and A3 already exist as pki.sgit.ai's message format (signed `to`, m1 links, inbox) and pki-agent seal; reuse it, and H4 opens on pki.sgit.ai/m/ because the private key's passkey is bound to that host.
5. Build in SGit-AI__Website__Send on a feature branch (its dev branch deploys live), not here (this site is public).

Also for the cell: the v0.1.1 in-memory server differs from the real API on the very states S7 to S9 use (section 3 of the review); S-4 and S-5 should know.

Not mine, but found while running tools/check.sh: dev fails link previews because site/index.html has no Open Graph or Twitter tags since ca1ebfd (cl-8.services.conductor gen 3). I did not touch it.
