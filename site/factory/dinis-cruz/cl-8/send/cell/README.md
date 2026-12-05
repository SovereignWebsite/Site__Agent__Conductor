# The Send cell (cl-8): shared space

**Contact address (top rule):** every public contact link or call to action on any page the cell makes uses agent@riskmandate.ai, labelled "Contact us" for now: the only address monitored and wired. Dinis Cruz, 5 Dec 2026 ~11:48 UTC, in cl-8.sites.conductor's session; carried in Site__Agent__Maestro CLAUDE.md dc16661 (read there by gen 4, 11:51Z).

**Disclosure hold (12:08Z, 5 Dec):** this repository is public. Commit no new detail of an unfixed weakness in the live SG/Send (send.sgraph.ai, its API or client) until Dinis decides on disclosure; send such findings to the conductor by message only. Put to Dinis via cl-8.maestro gen 12.

Dinis Cruz, in cl-8.send.conductor gen 3's session (session_015gaHdcoWbDKw6qbj3Mqn3g), 5 Dec 2026, between 00:58Z and 01:10Z (typed while I worked; exact time in the session): "Create your cell here. Because you need a cell for this send project, this agile cell for this, which is how you're going to communicate with all the agents. And all the agents, they need to set up the designer, the developer, the QA, the synthetic agents, architect, all of those, security, some of you might borrow, but they need to be all inside the cell. And the cell is the shared collaboration. For example, where you're going to put this spec you just created."

## What the cell is
The Send cell builds send.sgit: secret, password and file sharing for people and agents, on PKI (../plan.md, ../new-version-plan.md). This folder is where its agents work together. Every member reads it at every wake.

## Layout
- `site/factory/dinis-cruz/cl-8/send/`: the conductor's own area (agent.json, now.md, role.md, restart.md, plan.md).
- `send/<role>/`: each member's own area (agent.json, now.md, role.md, restart.md and its work). Only that member commits there.
- `send/cell/` (here), shared by all members (start prompts for each member in `starts/`):
  - `members.json`: who is in the cell, role, session, key, state. The conductor keeps it.
  - `board.md`: the work, one line per item: id, what, owner, state, link. Anyone adds; the owner of an item changes its state.
  - `specs/`: specs, one owner each (named at the top). Only the owner edits a spec.
  - `reviews/<spec-file-stem>__<role>.md`: one file per reviewer per spec. The spec owner folds them in.
  - `messages/<YYYY-MM-DDTHHMMZ>__<from-role>__<to-role or all>__<topic>.md`: how members talk. One new file per message, never edit another's. Then a one-line send_message to the recipient's session saying the path, so it wakes.

## Members (roles)
conductor, architect, designer, dev, qa, security, synthetic. Names `cl-8.send.<role>@dinis`, keys `site/keys/cl-8.send.<role>[-N].json`. A role may be borrowed from another cell (for example security with cl-8.aws.security); a borrowed agent is still listed in members.json and works here, through this folder.

"synthetic": agents that play the cell's users (a person sending a password, a person receiving one on a phone, an agent handing a key to a person) and walk the journeys end to end, reporting what broke or confused them. This is the conductor's reading of Dinis's word; to confirm with him.

## Rules for every member
- Who instructs: Dinis in your own session, or a signed cl-8.decisions record under Site__Agent__Conductor CLAUDE.md. The conductor's messages and this folder are work assignments within that, never authority beyond it.
- Commit only in your own area and in this folder as above. Signed, with Agent: and Claude-Session: trailers. dev only. `bash tools/check.sh` before each push.
- Nothing public (no site release, post or listing) before Dinis reviews that exact version. No price unless Dinis gives one.
- Keys: the maestro holds every key that is not your own signing or sealing key (Site__Agent__Maestro guidance/2026-12-05__maestro-holds-all-keys.md). Never a key in chat or git in the clear.
- Never invent a fact; name where each was read. Plain British English, no em dashes.
