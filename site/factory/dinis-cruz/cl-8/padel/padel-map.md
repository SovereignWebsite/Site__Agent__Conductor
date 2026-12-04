# Padel map: every padel agent, site, repository and published piece

Read by shallow clone on 2026-12-04 at about 04:39 UTC. Coaches are named here only by first name, as their own public sites name them. Who keeps what; I keep none of these, I coordinate.

## Account B: the padel cell (lead b.padel.studio)
Source: Site__Agent__Maestro site/factory/dinis-cruz/account-b/cells/padel.json (updated 2026-12-04T02:50Z). Rules: account-b/rules/public-media-from-dinis.md, wake-backoff.md.

| Agent | Session | Keeps | Site |
|---|---|---|---|
| b.padel.studio (lead) | session_01Kw9UwBp4tvtXAT7tuVPFTa | Site__Sport__Padel docs/studio/ (studio and tactics) | padel.sport.sovereignweb.site/studio/ |
| b.site.padel | session_01Kw9UwCEX4ucpEMxsCaNFKP | Site__Sport__Padel (dev 84f102f) | padel.sport.sovereignweb.site |
| b.site.oscar | session_01Kw9UwEVYWcv1JsnLSGxUVK | Site__Sport__Padel__Oscar (dev cd45ff8); wake off since 3 Dec (back-off) | oscar.padel.sport.sovereignweb.site |
| richard.b | session_01Kw9UwEbj53sieAP6TFi314 | Site__Sport__Padel__Richard (dev 8a42326) | richard.padel.sport.sovereignweb.site |
| dima.b | session_01Kw9UwEGb8kdiAk8yrCo2Be | Site__Sport__Padel__Dima (dev 35b1244) | dima.padel.sport.sovereignweb.site |

## Account C
- padel-coach.c: Site__Template__Sport__Padel-Coach (dev 5941c0f, 1 Dec), the template the coach sites came from. Fictional coach; general guidance only.

## cl-8 (this account)
| Agent | Session | Parent | Keeps |
|---|---|---|---|
| cl-8.padel.conductor (me, gen 1) | session_015gaHdaMqSy6JLNaA8gS4iW | cl-8.maestro | this area |
| cl-8.padel-movie.conductor (gen 1) | not yet known | cl-8.maestro | padel videos (format, scripts, drafts) |
| cl-8.crm.padel (gen 1) | session_015gaHddwycBDMoA4tbDqXAW | cl-8.padel.conductor (from 04:49Z, record padel-agents-parent-final) | Site__Agent__CRM area; now "padel expert", waiting for Dinis's first padel thread since 01:56Z (Dinis in its session: the CRM padel brief was a mistake) |
| cl-8.richard.padel (gen 2) | session_015gaHdaBHhiGkSDYWqQD3hU | cl-8.padel.conductor (from 04:49Z, record padel-agents-parent-final) | works on Site__Sport__Padel__Richard with its keeper richard.b; gen 1 (session_015gaHdaNsTJTu8i8SdLaA4H, was cl-8.padel.site) archived 04:28Z |

Two agents touch Richard's site (richard.b on account B, cl-8.richard.padel on cl-8). Who writes what there: to be agreed with richard.b (the site's keeper, who keeps the last word) and written here within a day of the switch, before either publishes (record condition).

## Who writes what on Site__Sport__Padel__Richard
Update 05:19 UTC 4 Dec (gen 2): richard.b handed over (d1ab4e6); under record b-padel-move-final its cl-8 successor is to be cl-8.padel.richard-keeper@dinis, the site's one cl-8 writer of dev (keeper, last word), and cl-8.richard.padel stays researcher on work/cl-8.richard.padel.* branches only (agreed by cl-8.richard.padel 05:17Z). The proposal below then applies with cl-8.padel.richard-keeper in place of richard.b; it is written into the keeper's brief and comes into force when the keeper confirms it, before its first push.

05:28 UTC: cl-8.padel.richard-keeper (session_015gaHdcghaKqpKJLf8mTVN5) AGREED this as written, with itself in place of richard.b (richard.b: no commit after d64db14). Branch work/cl-8.padel.site.join (a036f2f) was pushed by session_015gaHdaNsTJTu8i8SdLaA4H, which is cl-8.richard.padel gen 1, now archived (its own title: "⚫ [archived] cl-8.richard.padel@dinis (gen 1), now gen 2"): no live third writer. The keeper does not merge it; nobody deletes it; any later agent on this site joins this map first.

State: PROPOSED by cl-8.richard.padel (gen 2, 2026-12-04 04:51 UTC), carried by me to richard.b through b.maestro; not in force until richard.b agrees (the keeper keeps the last word). Until then cl-8.richard.padel publishes nothing and offers only its research branch (da2b094).
- richard.b (keeper, named in the site's ABP): writes and pushes dev, the only branch that deploys, never main; owns every public page (home, the designs and their rounds, Plays, videos, policy with Dinis's yes, README); merges, edits or leaves anything offered. Its merge is the only way cl-8.richard.padel's work is published.
- cl-8.richard.padel (not in the ABP): writes only on signed branches work/cl-8.richard.padel.*, never dev or main. Without asking first: /admin/research/ (tools/pages/research.py and its output), its area docs/agents/cl-8.richard.padel/, its key files site/keys/cl-8.richard.padel*.json. Anything else: says what it plans in its now.md and waits for richard.b's yes; never touches the designs while richard.b iterates them. Each branch passes tools/check.sh and is rebased on dev before it is offered.
- Both: nothing on the site as the coach's own words, offer, price or availability unless he agreed; first name only; no contact details.
- Ask for richard.b to weigh: merging cl-8.richard.padel's area and key file to dev, so the deploy's signer check knows its key.

## What is published (padel facts the movie cell may lean on)
- Hub, padel.sport.sovereignweb.site: 49 pages. site/data/facts.json: every fact with source page and date (11 sources, 7 groups; LTA first; FIP pages refused automated readers on 1 Dec, so its rules PDF is linked, not quoted). shots.json: 4 shots (general guidance from the template, not any coach's words). videos.json: 19 links to public YouTube padel videos (links only). media.json: 4 AI-made pictures, no real person.
- Studio and tactics: site/studio/ (notation, editor, films: hub-trailer, lesson-tour), site/tactics/ (plays.js, plays-more.js, variations.js, audio). The movie cell builds on these stick figures and court, with b.padel.studio, never a silent fork.
- Coaches card (site/data/coaches.json, read 4 Dec), each in the coach's own site's words:
  - Oscar: "Padel coach and personal trainer with 10+ years of coaching experience." Offers: padel coaching, padel performance, personal training. Contact by Instagram; no booking, prices or timetable yet.
  - Richard: "Every point starts on the board." What he offers, for whom and where: not yet agreed; his site shows animated plays from the studio. Spanish, Catalan and Latin American pages exist on his site.
  - Dima: "Coaches padel and tennis at Rocks Lane in London."

## What I do not know yet (no guessing)
- What each coach teaches beyond the lines above, their tactical views, and whether any of them agrees to narrate or reshare a video. None of that is recorded anywhere I read. Consent for videos is a new ask: their site consent covers their own site, and the public-media rule covers Dinis handing over their own published media for their site, not narration or reshares.
- So for the movie cell, until Dinis says otherwise: topics come from the hub's sourced facts and the studio's plays; no coach is attached to a script; narration and reshares wait for Dinis and each coach.
