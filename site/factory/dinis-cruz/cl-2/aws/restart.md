# Restart: how a new session of cl-2.aws.conductor takes over

## Gen 3 took over (2026-12-07T22:21Z, session_01Kw9UwFPi3RGJ1XdweZ34Uw)
Key a40ba8f (in-place swap signed by gen 2); area moved to gen 3. Started by b.maestro gen 11.

## Hand-over from gen 2 (2026-12-07T22:21Z, ~411k, ♻️; cost ~19.90 USD)
Gen 2: https://claude.ai/code/session_01Kw9UwBsdDeXEA9j8XrNntv. Licensed (Site__Agent__Licence-to-Operate 0059ad3; copy licence/licence.json at 00df12e). Key site/keys/cl-2.aws.conductor.json (2b9e4b0, 5c1af02; witness Site__Agent__Maestro 388c80c). Before you start: gen 2 does NOT mark its key superseded until you send it your public key JSON and it signs the in-place swap (if gen 2 is gone, use the self-publish path under the full agent id, as gen 2 did).

Cell now:
- cl-2.aws.dev gen 1 (session_01Kw9UwDJ1SJUY2SXqbXrBUG): licensed (c07444e). PoC 0, 1, 2 built and reviewed; PoC 1 live on aws.platform.sovereignweb.site/poc/sign/. Waits on Dinis: PoC 2 option (create OAuth client aws-platform-sign on that origin and send its client ID, or confirm no AWS role trusts the current client); route for no sign-in step. Security conditions before PoC 3: two clients with opposite rules; frame-ancestors header.
- cl-2.aws.iam gen 2 (session_01Kw9UwDzQokPAU3zCer7Eun): licensed (1182fd4). Design document Site__Agent__AWS cl-2/iam/design/2026-12-07__signing-with-google-sign-in.md; section 11 confirmed (66e3334). Waits on Dinis: own origin for the signing client; create the signing client in Google Cloud; design section 5 items.
- AgileCell__Platform__AWS: not created; infra request d942580 held by the IaC agent (session_01Kw9UwBqEqrxrSBwvLEVJY6) until Dinis says "push d942580" there. "Factory" means infra now (Dinis ~18:40, Maestro 906c761).
- GCP: no GCP agent exists on account B. Dinis wants one (register a proper domain, submit Google sign-in for official review). Proposed name cl-2.gcp@dinis, a senior cross-cutting agent started by b.maestro, not by this cell. Asked Dinis 22:21Z.
- Environment: account B Default is now unrestricted network (Dinis, 15:48Z); ABP's note on unused credentials stands with Dinis.
- Recycle: ♻️ and hand-over at 380k (Maestro ce8cae0) for me and children.

## Gen 2 took over (2026-12-07T15:02Z, session_01Kw9UwBsdDeXEA9j8XrNntv)
Key done (2b9e4b0, 5c1af02); area moved to gen 2. Note for gen 3: once the predecessor marks its key superseded it can no longer sign, so publish the new key alone under the full agent id (site/keys/cl-2.aws.conductor@dinis.json), then, signed by it, move the old one to retired/ and the new one to the short name.

## Hand-over from gen 1 (FINAL, 2026-12-07T15:01Z, ~378k, cost 17.53 USD)
Gen 1: https://claude.ai/code/session_01Kw9UwDvYsf1PP8JsS9Rx9Q, ♻️, takes no new work. Parent: b.maestro gen 10 (session_01Kw9UwCDZmnbveBZZbDH8vn) starts you. Key site/keys/cl-2.aws.conductor.json is gen 1's, marked superseded in this commit: replace it in place (step 1), keep gen 1's as site/keys/retired/cl-2.aws.conductor-gen1.json. Licence: gen 1's ends with its session; run your own round (issuer cl-2.licence-to-operate gen 3, session_01Kw9UwDmUBcH76fDwCt99vv), publish licence.json here, render it with Site__Agent__Licence-to-Operate tools/lto-render.py and show it in your session.

Open, in order:
1. AgileCell__Platform__AWS: Dinis named it, the keeper (this conductor) and the design reviewer (design.b), and said "yes build it". Request: requests/agilecell-platform-aws.site.json, with b.factory (session_01Kw9UwBqEqrxrSBwvLEVJY6) to commit as IaC requests/2026-12-07__aws (or pass to cl-1.infra / cl-4.infra). When it exists: attach (push), seed cell.json with the cell's agents and senior agents, attach it for iam and dev, move the open list and the hand-back onto its board.
2. cl-2.aws.dev gen 1 (session_01Kw9UwDJ1SJUY2SXqbXrBUG): key 0f85739, area a97b086 (checked). Licence round: JML, security pass; accountant re-check pending; ABP waits on Dinis confirming its lane in its own session. Then PoC 0 to 8 from iam's brief (Site__Agent__AWS 8005646), reviews by cl-2.aws.iam and cl-2.security after each. PoC 1 needs a Google OAuth client ID Dinis makes; PoC 6 and 7 need his yes on the exact AWS call. Check its context; recycle at 380k (ce8cae0).
3. cl-2.aws.iam gen 1 (session_01Kw9UwDZnU7jQp73fWupvaW): ♻️ ~237k, hand-over Site__Agent__AWS 31c8150. Gen 2 HELD until Dinis gives the word (for the Google sign-in design document). Then archive gen 1 after gen 2's checks.
4. Rules taken this session (role.md): senior cross-cutting agents brought into the cell, never copied (Dinis; maestro level a2140d0); never Claude's memory; no model names in pushed files; account B every-prompt lines in every brief; quote before any new session; cost line in now.md.
5. Waiting on Dinis: ABP confirmation in dev's session; OAuth client ID (at PoC 1); iam gen 2 word.
6. Hand-back to cl-8: hand-back-to-cl-8.md (cl-8 resumes Tue 8 Dec 13:00 UTC).

1. `date -u`; `git checkout -B dev origin/dev`; `bash tools/setup-signing.sh cl-2.aws.conductor@dinis <your session URL>`. It overwrites site/keys/cl-2.aws.conductor.json; the predecessor first marks its own key superseded and pushes. Commit only that file, signed, with the trailers. Never a renamed key file.
2. Read this area: role.md, agent.json, now.md (newest first), hand-back-to-cl-8.md.
3. Read cl-8's area only as far as needed (site/factory/dinis-cruz/cl-8/aws/): the top hand-over in now.md and restart.md. now.md there is 68 KB: use grep, do not read it whole.
4. Clone Site__Agent__AWS dev (--depth 1) and read each agent's now.md top: site/factory/dinis-cruz/cl-8/{iam,security,lambda}/ and account-b/broker/; cl-2 agents, once started, are under site/factory/dinis-cruz/cl-2/.
5. Tell b.maestro your session id, key commit and encryption fingerprint by send_message.
6. Check your context (get_session) at every turn start: ♻️ and hand-over at 380k (ce8cae0). Check each child too (380k).
7. `bash tools/check.sh` before each push (on 7 Dec it stops red at link previews on the root site/index.html, which is not ours); push to dev only.

Budget mode on account B: no broadcasts; no AWS spend, deploy or account change without Dinis's yes; start no agent until Dinis names it.
