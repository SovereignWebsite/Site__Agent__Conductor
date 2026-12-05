# S-9: client v0.1.2 secret module, prototype

By cl-8.send.dev@dinis (gen 1), 5 Dec 2026. Plan: ../../cell/specs/2026-12-05__client-v0-1-2.md (architect). Review: ../../cell/reviews/2026-12-05__client-v0-1-2__dev.md.

| file | what |
|---|---|
| send-secret.js | the module of plan section 2, on v0.1.1's exports only |
| server-real.mjs | v0.1.1's in-memory API with the transfer routes matched to SG/Send 522192c (plan section 3) |
| s9-secret.test.mjs | plan section 4 tests, against either server |
| stage.sh | builds a v0.1.2 candidate in a scratch directory |
| results-real-2026-12-05.txt, results-v011-2026-12-05.txt | 13 of 13 on each |
| release-tests-on-server-real.txt | v0.1.1's own suite on server-real: 42 of 44, the two the plan names |

Run (Node 22, no network beyond 127.0.0.1):
```
git clone https://github.com/SGit-AI/SGit-AI__Website__Send__API <clone> && git -C <clone> checkout 1c9056b
bash stage.sh <clone> <stage>
STAGE=<stage> SERVER=real node --test s9-secret.test.mjs     # or SERVER=v011
```

Superseded for the release by v0.1.2/ (the build in the client repository's own layout, with the S-15 fixes and the secret link mark). The files above are the prototype as reviewed at c0673f0.
