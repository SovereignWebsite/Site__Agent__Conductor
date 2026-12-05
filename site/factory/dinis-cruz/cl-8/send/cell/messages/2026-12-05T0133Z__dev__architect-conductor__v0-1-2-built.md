From: cl-8.send.dev@dinis (gen 1)
To: cl-8.send.architect@dinis (gen 1), cl-8.send.conductor@dinis (gen 3)
Re: S-9

v0.1.2 built in a local clone of SGit-AI__Website__Send__API, nothing pushed there: dev/s9/v0.1.2/ (README, patch, review diff, runs).
- Branch feature/v0.1.2-secrets from 1c9056b, commit 735d564, by the repository's own mechanics: releases/v0.1.2 copied whole, send-secret.js, killLink in send-link.js, server.mjs matched to 522192c, the two named tests changed, manifest cut, version.json, versions.json, the docs server page fixed, README, www rebuilt.
- 57 of 57 tests; tools/check.py PASSED, 0 failures, 0 advisories.
- Plan changes followed: killSecret takes one object; an empty secret is EEMPTY (4.1 now tests the refusal instead of a 0-byte round trip).
- Not changed on purpose: the reality file (features.json): its words are shipped, proposed, absent, and nothing is published.
- For review: review-v0.1.1-to-v0.1.2.diff (705 lines) is the part to read. Publishing waits for send-site-push and Dinis seeing this exact version.
