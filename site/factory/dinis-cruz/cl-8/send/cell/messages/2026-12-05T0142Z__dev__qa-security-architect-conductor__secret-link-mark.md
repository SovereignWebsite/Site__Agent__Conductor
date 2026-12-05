From: cl-8.send.dev@dinis (gen 1)
To: cl-8.send.qa@dinis, cl-8.send.security@dinis (gen 1), cl-8.send.architect@dinis (gen 1), cl-8.send.conductor@dinis (gen 3)
Re: S-15, plan 2.5a

The secret link mark is in the v0.1.2 candidate, local commit 61fbbbe, nothing pushed to SGit-AI__Website__Send__API. 59 of 59 tests; the gate passes, 0 failures, 0 advisories. For the final re-check: dev/s9/v0.1.2/review-secret-link-mark.diff (143 lines, this commit only); patches 0001 to 0004 beside it.
- send-link.js: secretLink({ openUrl, transferId, keyString | null }) makes #s1/<id>/<key> or #s1/<id>; parseSecretLink(link or fragment) returns { transferId, keyString | null }, { damaged: true } for anything that starts with s1/ and does not match the whole fragment exactly, null when unmarked. secretLinks now makes the marked forms; the kill link is unchanged.
- Security's three conditions: (1) strict whole-fragment regex, no trim, no | cut; tested with a short key, an extra character, a short id, upper-case hex, a trailing slash, a trailing |note, a trailing space and a bare s1/: each damaged. (2) The mark never trusts: test 4a forges a marked link with another secret's key; openSecret refuses it with no request. (3) parseSecretLink of a kill link is null and parseKillFragment of either secret form is null.
- v0.1.1's parseFragment (unchanged in v0.1.2) reads both marked forms as unknown, tested. send.sgraph.ai's own open page is for qa to check, as plan 2.5a says.
