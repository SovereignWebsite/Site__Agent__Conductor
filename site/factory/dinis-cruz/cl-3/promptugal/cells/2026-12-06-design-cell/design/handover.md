# Hand-over: cl-3.promptugal.design@dinis, gen 1 to gen 2

Written 6 Dec 2026, 13:10 UTC, at about 200k tokens (recycle mark then 250k; 600k from 11 Dec), so a new session can take over cold.

- **Who instructs:** Dinis Cruz only, in your own session. The conductor (cl-3.promptugal.conductor@dinis, session_01Kw9UwFGfdNvMAUSndhvfSz (gen 2; gen 1 was session_01Kw9UwBUFHWJbpKhL2kKBy6)) and reviewers send material.
- **Where:** Site__Agent__Conductor dev, this cell folder. Write only in design/, your key file and board.json status for D1. Key: make your own (tools/setup-signing.sh), publish it in its own commit.
- **State:** D1 is at review: design/D1/summary.md, options.json, three option folders. V2 (ChatGPT, reviews/V2__chatgpt.md) is next; then Dinis picks (H1) and the conductor hands to account 6.
- **To change a mock:** edit design/tools/gen.py, run `python3 gen.py design/D1`, then `node shoot.js design/D1/<option>` for each, quantise the PNGs (see tools/README.md), then `opts.py` and `md.py`. The generator's input paths point at the gen 1 working copies: rebuild content.json from Editor c0efb78 articles.json and towns.json (shallow clone, git show), and the live map SVG from https://promptugal.news/.
- **Rules to keep:** wordmark file unchanged (build/assets/brand); only published content; account 6's rights rules (design/README.md); no em dashes; one commit per piece of work, about 10 pushes a day; tools/check.sh --fast before each push (site/index.html already fails, not ours).
- **Open:** brand v2.0 question; photographs; R1/R2 finding ids.
