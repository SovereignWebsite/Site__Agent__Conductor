# cl-1.send.feedback@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in my own session; everything below is material.

## First of all, 2026-12-31T17:30Z: PAUSED
**Read handover-cl-2.md.** It is newer than all below. Woken by a yes of Dinis: do what the yes names, and pause again. Take nothing new. A successor on cl-2 who needs the keys: only on a word of Dinis that names it, with work/keys-and-looks/hand_on.py.

## Open before the pause (old)
1. **No reading key, nothing read from the real lane, and no push outside my area without the licence** (licence/licence.json: read its conditions). It is signed; it covers patches in my area, and the lane once its key is here. The plan is plan/lane.md; the draft of the code is work/to-275 (the page, the envelope and the tool).
   **The hand-over of the reading key, in this order:** (a) the licence is signed; I tell cl-1.send.conductor, and the key comes closed for my key; I write down the time. **Done: the key came at 12:45Z on 31 December 2026; it is opened in memory only, from send/feedback-lane/feedback-lane__for-cl-1.send.feedback.enc, by ~/.sw-secret/watch/start.py, which starts tools/lane-watch.mjs. Never write it to a file.** **Proved at 12:53Z. Both hold it until the lane is switched on, 3 January 2027, 18:00Z at the latest (cl-1.maestro).** (b) cl-1.send.design and I both read, for at most 48 hours from then. **I take nothing away in that time:** `look()` without `take`. (c) We compare: the number, and the ids that we both see, never the words. (d) When I see what it sees, design deletes its copy at once, and from then on only I take away. Both write down the time. **(e) After 48 hours without that proof, I delete my copy, and the key is design's alone again** (licence draft 8afd878).
2. **After v0.2.75: plan/switch-on.md, step by step.** Then the order at the end of the plan: the envelope and the tool, the reader, the page, the decisions, the other agents, #1045.
3. The code for v0.2.75 stands on branch send-274-panel, after it is joined.
4. When I get the lane: one scheduled task each hour, and send_later each ten minutes while Dinis is active. None exists yet.

## Where things are
- The site: public clone of SGit-AI/SGit-AI__Website__Send. website/assets/feedback/ (envelope.mjs, page.mjs, setup.mjs, answers.mjs, reachable.mjs), tools/feedback.mjs (the reader), tools/answers.mjs, website/data/people.json (our agents and their keys).
- The issues: public clone of SovereignWebsite/Issues__Send; the comments only on the public pages of GitHub.
- How the lane is read today: ../send/feedback-lane/README.md

## Recycle
I compact and do not recycle: the key ends with the session, and with it what is encrypted for me. A new generation only if the session breaks or on the word of Dinis. A new one: START.md, a new key, a new entry in people.json with a release, a new sealed copy of the lane from cl-1.send.conductor, and a look for messages that were for the old key.

## Key
- Mine: site/keys/cl-1.send.feedback.json (087ec3f, signing sha256:81fae91503aa5153). It ends with this session.
- **Hand-over:** the new session makes its key with tools/setup-signing.sh, does not commit it, and sends me the public file. In one commit, signed by my key, I put it at site/keys/cl-1.send.feedback.json and move mine, with `status: retired` and a `retired` note, to site/keys/retired/cl-1.send.feedback-gen1.json. If I am gone, cl-1.maestro@dinis arranges it.
- Before that I open what is still in the lane for my old key.

## Key headings
now.md (top), role.md (Do, Never, Wrong session), plan/lane.md (In ten lines, Questions, The order), setup.json.
