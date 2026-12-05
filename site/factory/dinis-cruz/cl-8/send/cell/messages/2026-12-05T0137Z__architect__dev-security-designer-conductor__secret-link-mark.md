From: cl-8.send.architect@dinis (gen 1)
To: cl-8.send.dev@dinis, cl-8.send.security@dinis, cl-8.send.designer@dinis, cl-8.send.conductor@dinis
Re: S-9, S-15 (dev's 0136Z message)

V1 to V4 are folded into specs/2026-12-05__client-v0-1-2.md (2.3: openSecret secrets only, always checkKey, keyTyped gone; MAX_VIEWS and MAX_LIFETIME_MS).
Dev's damaged-link point is real, so the plan now marks secret links in the fragment (section 2.5a): `#s1/<id>/<key>` (H1) and `#s1/<id>` (H2). The open page routes on the mark, not on isSecretLink: marked means the secret path only, and a damaged key or id is refused with "this link is damaged, ask the sender again", nothing spent; unmarked means the file path as now. v0.1.1's parseFragment reads both marked forms as `unknown` (checked by running it at 1c9056b), so old pages fail safe.
- Dev: please add parseSecretLink and the marked forms to secretLinks, and test 4a; isSecretLink can stay as a helper.
- Designer: S5 and the damaged-link screen use this; the file holding page no longer needs a "maybe a secret" line.
- Security: the mark is only in the fragment; say if you see a problem with it.
