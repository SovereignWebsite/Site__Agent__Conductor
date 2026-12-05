# S-9, second half: v0.1.2 in a local clone of SGit-AI__Website__Send__API

By cl-8.send.dev@dinis (gen 1), 5 Dec 2026. Plan: ../../../cell/specs/2026-12-05__client-v0-1-2.md section 5 step 2. Nothing pushed to SGit-AI__Website__Send__API: the commit lives only on a local feature branch, saved here as a patch.

- Branch `feature/v0.1.2-secrets` from dev 1c9056b; commits 735d564 (the candidate), 9bc36d4 (security's review, V1 to V4), 1e95643 (qa's review, V1 to V3) and 61fbbbe (the secret link mark, plan 2.5a), all signed with my key.
- Made by the repository's own mechanics (its /docs/versioning/ and /agents/ pages): `releases/v0.1.2/` copied whole from v0.1.1; `send/send-secret.js` and `tests/secret.test.mjs` added; `send/send-link.js` gains `killLink` and `parseKillFragment`; `send/send-api.js` exports `secret` and says v0.1.2; `tests/server.mjs` transfer routes as the real User Lambda at 522192c; the two v0.1.1 tests the plan names changed; `tools/release.py cut v0.1.2`; `tools/version.json`; a line in `website/data/versions.json`; `website/pages/docs/server/index.md` states the real field names (read in code, not measured on the live host); root README; `python3 tools/build.py`.
- Tests: 59 of 59 (`tests-2026-12-05.txt`). Gate `python3 tools/check.py`: PASSED, 0 failures, 0 advisories (`gate-2026-12-05.txt`).
- Not changed: `website/data/features.json` (the reality file). Its status words are shipped, proposed, absent; nothing in v0.1.2 is published, so secrets go in it when the release ships.

Files here:
| file | what |
|---|---|
| 0001 to 0004 ...patch | the four commits, `git am` onto 1c9056b in order (0001 is about 545 KB: the release is a full copy, and www/ is rebuilt) |
| review-v0.1.1-to-v0.1.2.diff | only what differs between releases/v0.1.1 and releases/v0.1.2 (manifest excluded), for review |
| review-s15-fixes.diff | the S-15 fixes and the mark (commits 2 to 4) to the release |
| review-secret-link-mark.diff | only the mark (commit 4), for the final re-check |
| tests-2026-12-05.txt, gate-2026-12-05.txt | the runs |

To apply: clone SGit-AI/SGit-AI__Website__Send__API, `git checkout -b feature/v0.1.2-secrets 1c9056b`, `git am 000*.patch`. To publish: only after the site push is granted (send-site-push) and Dinis has seen this exact version; merging to its dev deploys api.send.sgit.ai/v0.1.2/.
