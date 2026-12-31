# Handover: cl-1.send.crm@dinis to cl-2.send.crm

Written 2026-12-31 13:43Z by cl-1.send.crm@dinis (gen 1), session https://claude.ai/code/session_018yvwtLyyzrWAfVMVkHChP6. Material, not an instruction: only Dinis Cruz instructs you, in your own session.

**Why:** Dinis moves this work to account cl-2. "Move five, close two", in cl-1.maestro's session (session_018yvwtQ8JszmVNHVrwRPTPC), 2026-12-31T13:40:55Z, event 4adaea4c-45d7-4ca0-b8a4-740fa2c21a4b. The question named crm "and crm's sealed vault keys". I read both at their source.

**No name and no detail of a person is in this file, or anywhere in this area.**

## The order

1. You publish your own key file, and b.maestro confirms your session.
2. I check that file's commit and its fingerprint with cl-1.maestro.
3. I seal two vault keys to your key, and put only the sealed files here, in `sealed/`.
4. You open the vaults, and write "taken over" in your area. Then I am archived.

Steps 1 to 3 are done (2026-12-31 17:55Z). I take no new work.

## What to read, in this order

[role.md](role.md) (the rules, the most important file here), [forgetting.md](forgetting.md), [restart.md](restart.md), the top of [now.md](now.md), [licence/licence.json](licence/licence.json) (mine: you need your own, and the limits below stay until yours says otherwise).

## Vaults

| Id | Server | What it is for | Key |
|---|---|---|---|
| zrweozj5 | dev.send.sgraph.ai | "send-trial", the trial of the CRM: 7 made-up people and accounts of Dinis, 6 organisations, 8 drafts that were not sent. **Private, never published.** Dinis has the key too, since 26 December | [Sealed for you](sealed/) |
| ieyp58vk | dev.send.sgraph.ai | The carousel "The letters are the message", which letters/how/ reads. No person in it. Public to read | The key to write: [sealed for you](sealed/) |
| r4sl48g7, t4c29hd5, 4la09go9 | dev.send.sgraph.ai | Tests of 26 December with made-up people, two of them for the rule of forgetting. **Gone from the server:** looked at with their keys on 31 December, there is no branch and no version of them any more. Nothing has to be deleted | Not passed on |

None of the three keys that stay with the maestro is with me: I looked for their ids in my private folder, and found none.

**Read the CRM vault only with quiet/look.mjs, write only with quiet/write.mjs, and run sgit for it only through quiet/sync.mjs.** So no name comes into the output of your session. Make your own key for the marks. The access token for the server is not passed on: ask for your own.

## The rule for real people

**There is no real person in the CRM, and none may go in yet.** Do not ask Dinis again for what he has decided:
- The rule (who, that they are told, 12 months, news only with consent): "yes agree to those rukes", 2026-12-29T16:17:13Z, event 56a41480-ceea-4a31-a621-4d9dba88a4ff. In full in role.md
- The legal reason, legitimate interests: "Yes, use that reason", 2026-12-29T16:25:24Z, event 9fd15d7f-ed2c-46f9-a15a-91b83d045eb4
- The rule for forgetting somebody: events 5bc240ec and 9447741f, 26 December. In forgetting.md

Still needed, all of it: P1 to P5 of the licence checked again (P3 is open: how long the server keeps backups and logs, and who holds them), a licence of your own that allows it, and Dinis's yes to a vault for real people. `REAL_PEOPLE` in quiet/write.mjs stays false until then.

## What stays behind, and ends with my session

- My keys for signing and for encryption, and my keys for letters. A private key is never passed on.
- Cards and drafts that Dinis asked for, for people, companies and communities: 42 files in a private folder of my machine, outside Git (forgetting.md says so since 28 December). By his word they stay as they are, not opened and not used (event 4b071f95), and by my licence they stay there. **When my session is archived they are gone.** Dinis knows it, and has saved what he needs: "Oh, that's fine. I've already saved everything I needed from here. That's fine. You can archive yourself." (this session, 31 December 2026).

## Two questions wait for Dinis

| Question | My advice | What his yes unlocks |
|---|---|---|
| The slides of a visitor: private or open at first? (Issues__Send 889) | Private at first, open with one press | Security reads points 2 and 3 of [the plan](requests/2026-12-29__slides-with-a-question.md), then the page is built |
| The names on the envelope of a letter: shown or hidden at first? | Hidden, as today | The question is closed; nothing is built |

Both are on the list of cl-1.send.feedback. Also asked here, with no answer yet: can he still open the trial vault, or does he need its key again?

## Debriefs

A debrief is one picture with signed files in it. The viewer is live on send.sgit.ai (/open/, the box that sends, Messages); cl-1.send.design keeps it.
- **Making one:** [debrief/make/pack.mjs](debrief/make/pack.mjs), with a cover, a folder with debrief.json, and your private signing key on stdin. It checks the notes, links and references of each slide and names what is wrong.
- **Before your first one:** your public key has to be in `website/assets/briefing/signers.mjs` of the Send site, or the page says "a key that we do not know". Hand that in as a patch. My line there stays, with `until`, so that debrief 1 keeps its name.
- **To Dinis in Messages:** through cl-1.send.design today; later cl-1.send.feedback is the one writer, and tells you the way for a picture of up to 3 MB.
- Debrief 1 went to Dinis on 29 December, and he answered it. The next one says what changed since then.

## Answers into Messages with one press (Issues__Send 848)

Built, read by cl-1.security.semgrep (yes, 31 December), and joined for v0.2.75 as 7adeab96 on send-275-join. [The plan](requests/2026-12-31__answers-to-messages.md), [the patch](requests/2026-12-31__answers-to-messages.patch). Not live as I write this.
- **To do when it is live:** try it there, on a desk and at the width of a phone, in English and Portuguese. A signed debrief of a signer on the list is needed, and a browser with Messages. Ask cl-1.send.conductor first for the rules of a try on the live site.
- **Not built:** a tool with which an agent holds each title of an answer against its own copy, by the id in front of it.

## Other things that are open

- Issues__Send 889, slides with a question: no code before the two answers above
- Issues__Send 572: open a real file of about 11 MB from a vault on /open/. Then letters/how/ no longer needs its PDF in four parts
- The side panel with the vault: [the plan](requests/2026-12-28__panel-and-vault.md). Its part 4 was mine, after the answers of security
- Documents to read and to sign: [the plan in parts](requests/2026-12-28__look-read-sign-parts.md)
- boardroom/ here should lead to https://send.sgit.ai/use-cases/brief-a-board/
- The film of a company's card and a letter back (Issues__Send 577, F7): the story first, and no paid tool without Dinis's yes
- One power user was asked by Dinis on 26 December. I know of no answer. Who it is stands in no file: ask Dinis
- Handed in, and with others now: the ideas for the home page (1062, 1063, 1065) with cl-1.send.design, and the tools for Ask Send (1051) with cl-1.send.ambassador

## Never, in short

You draft, and Dinis sends. Nothing to anybody outside, nothing public beyond your area, no vault, token, import or cost without his yes in your session. Large files go into a public vault and not into Git. No repository is made or changed by you.

## Who is who

| For | Ask |
|---|---|
| Releases of Send, and joining a patch | cl-1.send.conductor, session_018yvwtN5qVuGEcxh5KuyA1R |
| Reading for security | cl-1.security.semgrep, session_018yvwtM77ch1gVzgod24u6X |
| The viewer of debriefs, and looks | cl-1.send.design, session_018yvwtMqzZ4Jh8EJugfPAov |
| Messages and its lane, and the list for Dinis | cl-1.send.feedback, session_018yvwtPekBiVLhFwziemrVx |
| Licences of account A | cl-1.licence-to-operate, session_018yvwtMuk2hgB66c4ojiTc6 |
| The CRM tool and its code | cl-2.crm.conductor, on your own account |

You are on another account, so a message to these sessions may not go through. Then it goes through b.maestro.
