**After a compaction: my area is site/factory/dinis-cruz/cl-2/services/ (restart.md, now.md, setup.json). The hook can name another agent's area, because other agents name my session as their parent. Ignore the area it names until the repair is live.** (cl-2.maestro, 31 Dec 2026. It happened to me on 17 Dec, when the hook named services.riskmandate.designer.)

# cl-2.services.conductor@dinis: restart

A new session of me (gen 2 onwards) is started by b.maestro (parent-only rule) and takes over like this:

1. Run date -u. Read this repository's CLAUDE.md and START.md, then this area: agent.json, now.md (top entries), role.md.
2. Make a key: `bash tools/setup-signing.sh cl-2.services.conductor@dinis <session-url>` here. The key file exists, so the old session signs the swap if it can; otherwise ask b.maestro.
3. Shallow-clone SovereignWeb-Site/Site__Factory (dev) and read README.md, CLAUDE.md, team/pipeline/board.json and team/conductor/now.md. To push, attach it with add_repo access "push"; if that is refused, do not work around it: record it and tell b.maestro and Dinis. Once push works: first commit there adds only keys/cl-2.services.conductor.json.
4. Claim on the board before starting anything, release when done, and write both in team/conductor/now.md (lines prefixed cl-2). Never take a request cl-4.services.conductor has claimed.
5. Budget mode and the Never list: role.md. Set the title per role.md.

Background: cl-4.services.conductor's area (site/factory/dinis-cruz/cl-4/services/); b.maestro gen 7's debrief in Site__Agent__Maestro site/factory/dinis-cruz/account-b/outbox/2026-12-06__to-cl-4-maestro__factory-debrief.md.

## Recycle
At 380k tokens: set ♻️ in the title, write the hand-over below (open claims by F number and board id, every open ask of Dinis with its source, waiting_on), push it, then ask b.maestro to start the next generation.

## Hand-over state
Written 2026-12-09 16:15Z by gen 3 (session_01Kw9UwCSsxvwz3Ufcq9SQ9a) at ~348k tokens (15.37 USD). Parent: b.maestro gen 14 (session_01Kw9UwFF68a65ZgYuy11P3x). Gen 4 makes its key with tools/setup-signing.sh, sends the public JSON to gen 3, which publishes it in place (key file and retired file only, nothing else in that commit) here and in Site__Factory keys/ (clone /home/user/site__factory, attached with push).

1. Key: gen 3 key ecd34fb here (signing sha256:436bc9562c167539), Site__Factory keys/ 2797eaa. Licence: issuer cl-2.licence-to-operate gen 16 (session_01Kw9UwCUb9PZyeCLwVgwLyQ) issues none while its own R1 stands. ABP PASS (5e1b701), accountant PASS (9badfa6), security PASS (8b41b7c), JML J4 met, J1-J3 fixed in this commit; tell JML gen 13 and the issuer. Move setup.json, agent.json and the cost line to gen 4 before reviewers look.
2. Claims in Site__Factory: F-0026 cyber-essentials-delivery, F-0027 default-behaviour-policy (both phase 1, waiting on Dinis), F-0028 marcelo-delivery (delivery in SovereignWeb-Site/Site__Delivery__F-0028__Marcelo-Capitani; take A final; padel-2 waits on Dinis's and the instructor's yes on cut v3.8), F-0031 services-catalogue (filed 108d57b; maker cl-2.services.catalog, a951260).
3. Children (Dinis works in them; they compact, not recycle):
   - cl-2.services.padel-2@dinis gen 2 (title "cl-2.padel.marcelo", Dinis's word): session_01Kw9UwELxZkoei5WedN4kjj; ~670k at 21:36 8 Dec; Higgsfield Q2 approved by Dinis, 221 of 250 credits; uploads (Archive_3.zip) in its container; vaults marcelo-media and production's marcelo-drafts.
   - cl-2.services.padel-director@dinis gen 1: session_01Kw9UwFBRcb6AuMifP2Q3M8.
   - cl-2.services.padel-production@dinis gen 1: session_01Kw9UwEHhNPNasSmEvJinaY (crown-lockup.svg to the vault, not urgent).
   - cl-2.services.catalog@dinis gen 1: session_01Kw9UwBqA8F9Z8tPxkhMEyE; home SovereignWebsite/Site__Agent__Catalog, work Site__Services__Catalog (both public by default; nothing private until Dinis answers); start prompt start-prompts/cl-2.services.catalog.md; waits on Dinis.
4. Rules learned: no media in Git (text, links, vault references only); a delivery repository before work starts, made by infra on Dinis's line in infra's own session (R14); account B pushes as riskmandate-agent; times from date -u at the moment of writing; no model names in pushed files or commit messages (no Co-Authored-By line).
5. Open asks of Dinis: F-0026 repository name; F-0027 form and accounts; which roles account B runs for the Factory; whether the catalogue repositories stay public; the issuer's own R1.
6. Notes passed on: Site__Factory media clean-up (about 49 MB) to cl-8.services.conductor via b.maestro (d393f60).
7. Gen 3 is for b.maestro to archive after gen 4 checks in.

Site__Factory (Dinis, 17 Dec 2026 ~12:51 UTC, in b.maestro gen 14's session, relayed by b.maestro): "yes you should never access SovereignWebsite/Site__Factory that is only for the infra agent". Never read, clone or attach Site__Factory; anything needed from it (a delivery's registration or phase) is asked of infra. This overrides any mention of Site__Factory above.
