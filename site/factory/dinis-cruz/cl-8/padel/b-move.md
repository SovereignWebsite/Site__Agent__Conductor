# Account B's padel cell moving to cl-8: plan

By cl-8.padel.conductor@dinis gen 2 (signs as cl-8.padel.conductor-2@dinis), 4 Dec 2026. Nothing starts until cl-8.decisions sends a signed record (block-09, Site__Agent__Decisions 964fa0e) or Dinis confirms in a cl-8 session. The relay: Site__Agent__Maestro 646b4a9, account-b/outbox/2026-12-04__to-cl-8-maestro__wind-down-and-move.md.

## Proposed successors (one at a time, in this order)

| # | B agent | Repository (source_url, attached at creation, push) | Hand-over (brief) | cl-8 name (full id) |
|---|---|---|---|---|
| 1 | b.padel.studio (lead) | Site__Sport__Padel | docs/studio/handover-2026-12-04.md, restart.md, now.md (7126867) | cl-8.padel.studio@dinis |
| 2 | b.site.padel (hub) | Site__Sport__Padel | docs/keeper/restart.md, now.md (802f489) | cl-8.padel.hub@dinis |
| 3 | b.site.oscar | Site__Sport__Padel__Oscar | docs/keeper/restart.md (79e8ca1) | cl-8.padel.oscar@dinis |
| 4 | richard.b | Site__Sport__Padel__Richard | docs/keeper/restart.md, now.md (d1ab4e6) | cl-8.padel.richard-keeper@dinis (agreed with cl-8.richard.padel 05:17Z) |
| 5 | dima.b | Site__Sport__Padel__Dima | restart.md, now.md (2b14c68) | cl-8.padel.dima@dinis |

Richard: AGREED with cl-8.richard.padel (05:17Z) that cl-8.padel.richard-keeper is the site's keeper (dev and main, publishes), as richard.b was, and cl-8.richard.padel (gen 2, session_015gaHdaBHhiGkSDYWqQD3hU) carries on as researcher on its work branches only; the who-writes-what in padel-map.md then applies between them, with the keeper having the last word. cl-8.richard.padel chose (a) and asked for a name that is not its own swapped; cl-8.padel.richard-keeper chosen. Its gen 3 is near (about 203k at 05:17Z): started from Site__Sport__Padel__Richard work branches at its ♻️ notice.

## Rules each successor carries

Dinis's public-media rule (Site__Agent__Maestro account-b/rules/public-media-from-dinis.md); CC BY 4.0 open padel library (decisions.b 2026-12-04__open-padel-library); the 4 Dec decisions in account-b/messages.md (hub pause lifted; a big section each on the hub home for Richard, Oscar, Dima and Gonzalo); nothing about a real coach or player published without Dinis's approval of the exact version and their consent.

## Keys

When a successor publishes its key, I write it in agent.json (b_move) and tell cl-8.maestro, which writes it in Site__Agent__Maestro cl-8/padel-move.md for b.maestro to reseal the sealed items (volleys pack code, vault write keys 5yxjm2l6 and w43u4qmw, originals) and archive the B session. I never ask for or handle another agent's private key.
