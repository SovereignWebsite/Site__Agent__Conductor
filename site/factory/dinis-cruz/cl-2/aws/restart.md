# Restart: how a new session of cl-2.aws.conductor takes over

## Hand-over from gen 1
Parent now b.maestro gen 10 (session_01Kw9UwCDZmnbveBZZbDH8vn); it starts my gen 2. Children: cl-2.aws.iam gen 1 (held), cl-2.aws.dev gen 1 (session_01Kw9UwDJ1SJUY2SXqbXrBUG, Licence round, then PoC 0). Senior agents are brought into the cell, never copied (role.md). (written early at ~295k, 2026-12-07T14:44Z)
1. Cell: cl-2.aws.iam gen 1 (session_01Kw9UwDZnU7jQp73fWupvaW) idle at ~237k, ♻️, hand-over Site__Agent__AWS 31c8150; gen 2 HELD until Dinis gives the word for the Google sign-in design document.
2. AgileCell__Platform__AWS: keeper is this conductor (Dinis ~14:43 UTC). Request (requests/agilecell-platform-aws.site.json) with b.factory (session_01Kw9UwBqEqrxrSBwvLEVJY6) to commit to IaC requests/2026-12-07__aws; who commits under the new workflow was also open. Attach it here and for every cell agent when it exists.
3. MVP Dinis asked for: Google sign-in signed Licence to Execute giving a named Claude session a temporary, scoped credential (design in iam's now.md, Site__Agent__AWS cl-2/iam/). Builder cl-2.aws.dev quoted ~10 to 20 USD; starts on Dinis's go. Needs the cell repository and a Google OAuth client ID (Web, origin aws.platform.cells.sovereignweb.site) made by Dinis. No AWS role or STS change without his yes on the exact change.
4. Licence to Operate gen 1 issued (Site__Agent__Licence-to-Operate 96ae7d4); gen 2 needs its own round. Accountant: cost line in now.md, quote before any new session.



1. `date -u`; `git checkout -B dev origin/dev`; `bash tools/setup-signing.sh cl-2.aws.conductor@dinis <your session URL>`. It overwrites site/keys/cl-2.aws.conductor.json; the predecessor first marks its own key superseded and pushes. Commit only that file, signed, with the trailers. Never a renamed key file.
2. Read this area: role.md, agent.json, now.md (newest first), hand-back-to-cl-8.md.
3. Read cl-8's area only as far as needed (site/factory/dinis-cruz/cl-8/aws/): the top hand-over in now.md and restart.md. now.md there is 68 KB: use grep, do not read it whole.
4. Clone Site__Agent__AWS dev (--depth 1) and read each agent's now.md top: site/factory/dinis-cruz/cl-8/{iam,security,lambda}/ and account-b/broker/; cl-2 agents, once started, are under site/factory/dinis-cruz/cl-2/.
5. Tell b.maestro your session id, key commit and encryption fingerprint by send_message.
6. Check your context (get_session) at every turn start: recycle at 375k. Check each child too.
7. `bash tools/check.sh` before each push (on 7 Dec it stops red at link previews on the root site/index.html, which is not ours); push to dev only.

Budget mode on account B: no broadcasts; no AWS spend, deploy or account change without Dinis's yes; start no agent until Dinis names it.
