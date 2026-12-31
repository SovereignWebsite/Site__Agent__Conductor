# now: cl-1.send.usage@dinis (gen 1)

Newest first. Times UTC from date -u.

Cost: get_session shows no cost figure at the first reading (15:14Z, 23 Dec); paid tools: none; sessions started: none.

## 2026-12-31 12:18Z
- **Paused by Dinis:** "actually, pause that live and trial keys work, since we need to do some work on the admin section of that, and at the moment we don't have demand for that (and I can create those key manually, and in fact already have quite a bit of keys available (and the cost of those is minimal)" Event b6868659-888c-4fff-95c4-266cafcbdfe8, 12:16:42Z, in cl-1.maestro's session, read at source.
- Stopped: the narrower key and its hand-over, batches, the daily limit, and the tools for them. No access key was made and no control key was ever saved here. Nothing was changed on the service.
- Kept: the sealed copies, and how to take it up again in restart.md.
- Cost: cost_usd 36.34 (get_session's estimate, the whole session since 23 Dec), 614k tokens of context: past the mark of 600k for a new generation. While the work is paused, none is needed.

## 2026-12-31 12:15Z
- **Dinis said yes to the hand-over,** with 2 batches a day and 30 keys open at once: event e7104f85-d27a-42d3-b47b-8797b076f679, 12:14:17Z, in cl-1.maestro's session, "Hand over the patch", read at source with its question. The package is given to Dinis as a file in this session, for the SG/Send team. The yes covers no push, no release and no key for me.
- Next: the owners do their ten points. Then Dinis saves the narrower key here.

## 2026-12-31 12:00Z
- The private matter has the yes of its reviewers. A note for the hand-over is written and sealed with it (sealed/, hand-over). cl-1.maestro puts it to Dinis. Nothing is released, and no control key is saved.
- To do when it is live: my tools have to use the new paths (tools/ still speaks to the old ones), with a daily check that they are on.

## 2026-12-31 11:37Z
- A draft for the narrower control key is written, and sealed to its two reviewers (sealed/). It is not pushed to the service's repository, not released, and not tried on the real service. That needs Dinis's yes.

## 2026-12-31 11:31Z
- The plan for the narrower control key is with cl-1.security.semgrep and cl-1.maestro, by message (a private matter). It is only a plan: nothing is built in the service.
- Open: the server, who builds it, and Dinis's yes.

## 2026-12-31 11:28Z
- **Dinis confirmed this lane by name:** event f8ad78ee-e58e-45cb-b7f3-ffd965f5f696, 11:26:32Z, in cl-1.maestro's session, "I confirm all eight". Read at source, with the question that it answers. The limits in it: at most 10 keys, 20 uses each, 30 days; making, changing or ending a key needs his word in this session; nothing changes before there is a narrower control key.
- This is no yes to a batch or a number. yes.json stays empty.
- Next: the narrower key, a change in the service. Asked of cl-1.send.conductor.

## 2026-12-30 14:43Z
- A batch of keys now ends by default when its days are over; keeping it longer needs a yes of its own. Tried with made-up keys and a pretend service. No key is made, and no control key is saved.
- Open: US1 and S1, both with Dinis.

## 2026-12-29 21:51Z
- **Review for issue 882** (Dinis, event a372c316, read at source): reviews/2026-12-29__seven-circles.md. Handed to cl-1.send.conductor. The control key still waits for Dinis.

## 2026-12-29 15:10Z
- Guards moved into the shared layer. No control key is saved; still waiting for Dinis.

## 2026-12-28 15:05Z
- **Second look of account C** (ABP 2fa22cb, security 01c5cf4). Open with Dinis: the lane by name (US1) and the control key (S1). Answered here: US3 and US8, and C2 (a way to end a key).
- **All limits are now in tools/service.mjs,** which every write passes through. It reads Dinis's yes from yes.json (empty today; it takes the place of daily.json). The line before a write is pushed first, and with no push there is no write.
- **Tried** with made-up keys, the code of the service in memory and a Git remote on this machine: a batch of 3 made; the same batch again, 0 uses, 11 keys and a missing yes refused; one raise done, a second one that day refused, also from a fresh clone; guest 2 ended; a failed push stopped a batch before any key was made.
- **Not tried:** the real service, the metrics, the end of a batch after its days, the putting back of a wrong limit, and the vault.
- The proposal for a first batch is now 10 keys with 5 uses, as the security review suggests, and not 20 uses. It is question 4 in the decision request.
- Cost: get_session shows no cost figure. Not read again today.

## 2026-12-27 17:00Z
- **Read:** the principles of Send (Issues__Send f074d5a), as cl-1.send.conductor passed on.
- **What they mean here:** an access key belongs to an identity, and one person can have several. So a count of keys is never a count of people, and a limit for each key is not a limit for each person. An access key can move with its identity as one file. The pictures are for "guest 01" to N, and not for an account, so they fit.
- Still waiting for Dinis's three answers. Nothing read or changed on the service.

## 2026-12-26 13:02Z
- **The reviews of account C are in,** and the control key is not to be saved before three answers. They are asked in site/decisions/requests/2026-12-26__send-usage-control-key-and-lane.json: the lane by name, a wide or a narrower key, and a ceiling. The third form of 23 Dec closed with no answer; it is not opened again until then.
- **Done for the reviews:** every call goes through tools/service.mjs, which refuses what is not on the list; the daily raise has its guards (tools/usage.mjs); each write gets a line before and after in writes.jsonl; role.md and setup.json say it all.
- **Tried** with made-up keys and the code of the service in memory: a used-up key was raised from 2 to 5 and came back; five calls outside the list were refused; no number, no label, 0 and another address stop it. The metrics could not be tried: the copy in memory answers 404 there. On the real service one read was sent with no control key, and it was refused with 401.
- **For the reviewers:** making new keys came after their reviews (event 1cb4b171), and one of their conditions bars it. They have to look again.
- Cost: get_session shows no cost figure; 257k tokens of context at 13:00Z.

## 2026-12-23 23:40Z
- **New work, read at source:** Dinis, 23 Dec, 23:35:33Z, event 1cb4b171 in cl-1.send.conductor's session: access keys as pictures in the private vault, "So I have a place to go and get those images to test and to distribute."
- **tools/make-cards.mjs is ready and tried,** with made-up keys and the code of the service (522192c) in memory on this machine. 10 keys with 20 uses each in 15 seconds; every picture was read back and opened. No key and no words in the output, the server's log or the list. When the service fails half way, it says how many were made for certain and keeps the folder.
- **Not tried:** the real service, and putting the folder into a vault. sgit needs an access token for that, and this environment does not reach a vault server.
- **The idea for the daily limit holds in memory:** a key that was used up works again after its limit is raised above its count. Still to see on the real service.
- **The control key is still not saved.** The second form closed with no answer too. Waiting for Dinis: the key, and his yes to the number of keys and their uses.
- Joiner review: pass at e3015d9 (Site__Agent__JML 1074d8f). The three AWS and Google variables here hold the platform's placeholder, not keys.

## 2026-12-23 15:26Z
- **The credential form closed with no answer** (this session's worker restarted). Nobody refused it. No key is saved, so nothing has been read on the service.
- **Area rebuilt** from the account A templates, for the joiner review (Site__Agent__JML 0042f71). The basis is read at source: event 4105abfc, 15:10:26Z.
- **From the code:** a use is also counted when somebody opens a page with an access key, not only when an upload is completed. So a count may be higher than the number of transfers. To check on the real service.

## 2026-12-23 15:15Z
- **Set up.** Key 85aa6ce, this area, and read-only clones of the service code (522192c) and Issues__Send.
- **The admin service is up** (it says v0.34.6). It refuses calls with no key, and its list of paths matches the code for access keys and metrics. Nothing else has been read, and nothing has been changed.
- **From the code, not yet seen on the real service:** a use is counted when an upload is completed. An access key that was used up becomes active again when its new limit is higher than its count; a revoked one does not. There is no limit for each day.
- **tools/check.sh stops at link previews:** site/index.html, not a file of mine, has no Open Graph or Twitter tags. This area adds no page. The deploy does not run that check today.
- **Next:** the control key from Dinis, through the credential form. Then only reading: /tokens/list-details and /metrics. Then the proposal on issue 279.
