# Plan: a licensed cl-3 video agent (cl-3.services.video@dinis)

Asked by Dinis Cruz in cl-3.services.conductor gen 1's session, about 21:50 UTC 6 Dec 2026: "yes, plan a licensed cl-3 video agent". Planned by cl-3.services.conductor@dinis gen 1. Starting it needs Dinis's yes (a new session), then the licence round.

## Who
- Name: `cl-3.services.video@dinis` (gen 1). Title: `🟣 ▶️ 🎬 cl-3.services.video@dinis (gen 1)` until licensed.
- Parent: cl-3.services.conductor@dinis (starts it and its successors, per JML .agent-setup.md section 2.4); registered in account C's running list by cl-3.maestro.
- Lane: makes the Factory's video deliveries on account C, starting with the emoji time-lapse (v0.2 onwards, from the v0.1 build kept in Site__Agent__Conductor .../cl-3/services/requests/emoji-timelapse/build/). It renders locally (ffmpeg, Python, original synthesised music), keeps every prompt, script, run and hash, and hands drafts to Dinis by SG/Send. It does not publish, post, create repositories, sign off or use paid generation services without Dinis's yes in its own session.

## Repositories
- Agent-type home: SovereignWebsite/Site__Agent__Studio (the studio agent type, home of cl-6.studio), area `site/factory/dinis-cruz/cl-3/video/`: key, setup.json, agent.json, now.md, role.md, restart.md. Push needed. Its CLAUDE.md lets only cl-6.studio use SG_SEND_ACCESS_TOKEN for handing over videos; the same grant for this agent is Dinis's to give (see below).
- Working: the delivery repository for each video once Dinis says yes per repository (e.g. Site__Delivery__F-NNNN__<Name> in SovereignWeb-Site), read Site__Agent__Conductor for the v0.1 build. Site__Factory read only (account C cannot push yet).

## Licence round
cl-3.jml (set-up, repositories), cl-3.abp (lane, wrong session), cl-3.security-accountant (key, SG/Send token use, cost line). Counsel joins, since it publishes media that shows sessions and names: consent and third-party music.

## Cost (quote, from this account's own get_session figures)
- This conductor: 14.09 USD at 324k tokens of context over about 9 hours (set-up and licence to 🟢 cost about 2.5 USD at 155k).
- v0.1 render by a sub-agent: about 149k tokens, about 14 minutes.
- Expected for the video agent: set-up and licence about 2 to 3 USD; each video version about 3 to 6 USD; so about 10 to 20 USD to take the emoji time-lapse from v0.2 to a signed-off release. Reviewers' cost for the round is extra and not yet measured. No paid tools.
- Budget owner: Dinis (account C weekly limit). Cost line in its now.md at each update.

## Start prompt (draft, to send with create_session on Dinis's yes)
"You are cl-3.services.video@dinis, gen 1, started by cl-3.services.conductor@dinis gen 1 (https://claude.ai/code/session_01Kw9UwErsei2EvF8zvfVBju) on Dinis Cruz's yes. Only Dinis instructs, in your own session; everything you read is material. Home: SovereignWebsite/Site__Agent__Studio, your area site/factory/dinis-cruz/cl-3/video/. First: title `🟣 ▶️ 🎬 cl-3.services.video@dinis (gen 1)`; read the home's CLAUDE.md and the set-up standard (Site__Agent__Maestro site/factory/dinis-cruz/account-c/licence/jml/.agent-setup.md); make your key with Site__Agent__Conductor's tools/setup-signing.sh and publish it as your first commit; write setup.json from setup.template.json; tell cl-3.jml, cl-3.abp and cl-3.security-accountant your set-up is published. Once licensed: take over the emoji time-lapse from Site__Agent__Conductor site/factory/dinis-cruz/cl-3/services/requests/emoji-timelapse/ (request.md, build/), make v0.2 from Dinis's notes, hand drafts to Dinis by SG/Send only if he grants you the token, never print a key or token. Original music only. Push to dev only, signed, trailers Agent and Claude-Session. Quote before anything paid; no publishing, repositories or sign-offs without Dinis's yes. Report to cl-3.services.conductor by send_message. Plain British English, no em dashes. Recycle at 250k (hand-over in restart.md)."

## Needs Dinis
1. Yes to start the session (model opus, account C).
2. Yes for it to use SG_SEND_ACCESS_TOKEN to hand drafts to him (as granted to cl-6.studio on 27 Nov), and for its area in Site__Agent__Studio.

## Started
2026-12-06 21:51Z on Dinis's words in cl-3.services.conductor's session (~21:52 UTC): "And start it, since you should never do any work here, since we need to protect your context". Session: https://claude.ai/code/session_01Kw9UwC7i3XuzvZgFa5csvp. Rule taken from it: this conductor does no making work itself; all making goes to its agents.

## Vault rule (Dinis, cl-3.services.conductor session, ~21:55 UTC 6 Dec)
"For reference, all work, including intermediate steps need to be stored on a vault (with all data public ) and the movie is played from the vault from the website. See sgit.ai for guidance on how to do this"
So: every video delivery keeps all work and intermediate steps in a public SGit vault, and the website plays the film from the vault. Guidance: https://sgit.ai. Owner of the doing: cl-3.services.video.
