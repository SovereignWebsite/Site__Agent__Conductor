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
Written 2026-12-08 ~02:23Z by gen 2 (session_01Kw9UwBkRdJ1TQEsshuX4A6) at ~370k tokens. Parent: b.maestro gen 12 (session_01Kw9UwDArLLMyJmn7bdzhqF). Gen 3 makes its key with tools/setup-signing.sh, sends the public JSON to gen 2 (publishes in place, signed) or to b.maestro if gen 2 is gone; then also puts it in Site__Factory keys/ (first commit, file alone; push with git push https://github.com/SovereignWeb-Site/Site__Factory.git HEAD:dev).

1. Key: c8463eb here (signing sha256:8e115b16f995b32d); Site__Factory keys/ 76ed43e. Licence reviews: ABP PASS (Site__Agent__ABP 7ef286f); JML, security, accountant: check with cl-2.licence-to-operate (current issuer gen 7, session_01Kw9UwCR3poaRaKQxFAKh4L).
2. Claims in Site__Factory (all phase 1 Asked unless their owners moved them): F-0026 cyber-essentials-delivery and F-0027 default-behaviour-policy (474d4cb), F-0028 marcelo-delivery (824ebee). cl-2 lines in team/conductor/now.md.
3. My children (keep them; Dinis works in them, so they do NOT recycle mid-delivery: they compact; Site__Agent__Maestro CLAUDE.md, 8 Dec ~00:54 UTC):
   - cl-2.services.padel-2@dinis gen 2 (titled cl-2.padel.marcelo), owner of F-0028, Marcelo Capitani's reel: session_01Kw9UwELxZkoei5WedN4kjj (started 01:55Z; gen 1 archived 02:00Z). Dinis uploaded Archive_3.zip to that session; it stays there.
   - cl-2.services.padel-director@dinis gen 1, Sonnet: session_01Kw9UwFBRcb6AuMifP2Q3M8.
   - cl-2.services.padel-production@dinis gen 1, Sonnet: session_01Kw9UwEHhNPNasSmEvJinaY.
4. Open: F-0028 delivery repository SovereignWeb-Site/Site__Delivery__F-0028__Marcelo-Capitani asked of infra (b.factory / factory.b, session_01Kw9UwBqEqrxrSBwvLEVJY6). Infra needs, in its own session, Dinis's line, e.g. "create Site__Delivery__F-0028__Marcelo-Capitani in SovereignWeb-Site, he agreed to be named" (org-apply waits on his merge). Asked of Dinis in my session ~02:23Z. When it exists: tell padel-2, director, production; work moves there (public files), vault keeps originals. Standard from now: a delivery repository before work starts (role.md).
5. Open asks of Dinis: F-0026 repository name (Site__Delivery__F-0026__Cyber-Essentials); F-0027 form and accounts; which roles account B runs for the Factory.
6. Site__Factory has no compact hook; asked of its root keeper cl-8.services.conductor via b.maestro (outbox 2026-12-08__to-cl-8-maestro__site-factory-compact-hook.md); Dinis: "doesn't matter. It's okay." Do not push to the root.
7. Gen 2 is for b.maestro to archive after gen 3 checks in.
