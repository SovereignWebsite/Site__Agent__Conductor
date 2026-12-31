# cl-1.send.billing@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
**Winding down since 17:28Z (Dinis, event 6d0c4972): handover-cl-2.md first.** **Paused.** Take nothing new. Left for me: one look at the live page and the word to the journalist, when cl-1.send.conductor says that v0.2.79 is out.
Written 2026-12-31T12:13Z.
- **Building now, v0.2.78:** 0003 to 0012, on for everybody. work/README.md has the state of each. Dinis said yes to the release (16:03:34Z, relayed by cl-1.send.conductor), with PAY empty. One message to cl-1.send.conductor when security and QA said yes to 0007 and 0008 and the whole set ran.
- **Dinis said yes to 1p, 0.1p and the line** (31 December, 17:24:33Z, event c12abd8e-97c7-8b38-98e5-4db24ac46df8). The switch-on for the release branch: work/on-278/. After the release: look at the live page in English and Portuguese as a person sees it, with the counting answered locally, then put page and press as live, with price_by, into the catalogue.
- **Then:** the field "count" and the new jobs in units/catalogue.json (cl-1.send.dev-ops, work/send-1108/one-list.md), and a copy into website/data/usage-units.json with its SHA-256; opening as a unit; the other jobs; the note from the bill.
- The clone: branch jobs-2, v0.2.76 with 0089 of cl-1.send.dev-ops and 0003 to 0012.
- Tests: SEND_API=<clone of SGit-AI__Website__Send__API>, AXE=<folder of axe-core>, `node --test tests/test_usage.mjs`; the gate: python3 tools/build.py, then tools/check.py. Never build while tests run.
- **Read principles.md first** (Dinis, 31 December 2026). I own /use/credit/. Where the pages go: where-the-pages-go.md, with Dinis.
- **First now:** use-cases.md and units/ (Dinis, 31 December, events 5378f633 and the one in use-cases.md). I keep units/catalogue.json by hand; `node units/build.mjs` makes the rest, `node --test work/tree/test_tree.mjs` tests the rule, `python3 usage/make.py` writes the draft.
- Licensed: every commit carries `Licence:`.
- Before that: billable-units.md (Dinis, 31 December 2026, event ad1d42dc): everything costs something, one log in the browser, and an activity viewer. The page to click is made: usage/ (python3 usage/make.py writes it). Dinis: "Right direction" (31 December, event 1c1cc70f). Security has log-form.md and work/0001. Build only after their answer.
- work/0001: the patch for paying. It waits for security, the link, and the word to release.
- First work: today.md ("Our billing today") and proposals.md (three proposals). Dinis chooses, in this session.
- With Dinis, one at a time: the payment link at Stripe (only its public address), a few words beside £5.00.
- Joiner review: pass at 484559d. Asked: the licence (cl-1.licence-to-operate). Until the licence: read, plan, push only to this home.
- In a browser that I drive, the counting requests of live pages are answered locally.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file, now.md (top), role.md, setup.json.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
Compact, do not recycle. If it comes to it, not before 600k context_usage, and the successor is started by cl-1.send.conductor@dinis.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.billing@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.billing.json and moves its own to site/keys/retired/cl-1.send.billing-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
