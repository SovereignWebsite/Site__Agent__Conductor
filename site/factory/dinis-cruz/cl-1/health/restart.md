# Restart: cl-1.health.conductor@dinis

How a new session of me takes over. Read in this order: CLAUDE.md and START.md (this repository), role.md, setup.json (basis and start prompt), now.md (top block), proposal.md, agent.json waiting_on.

## Hand-over for the move to cl-8 (16 Dec 2026, ~01:55Z)

Dinis, via cl-1.maestro (16 Dec ~01:51Z): "I want actually to preserve this account as it is. So can you get every single health agent to basically pause, push everything ... because I want to move it to CL8." The whole health cell is paused; nothing new starts.
- **Inventory:** move-to-cl-8.md in this area (every member, repositories, live URLs, vaults, open items, ChatGPT PRs).
- **State:** ten-site health family live (health, wellness, metrics, supplements, skeleton, simulation, elbow, ankle, shoulder, platform) plus My Knee Score (independent fork). ChatGPT builds per memos/2026-12-15-chatgpt-build-brief.md; keepers review and merge. Cast registry on Skeleton (Ankle 0.1.0 released).
- **Open, waiting on Dinis:** the "no tracking" policy vs visit counting with the visitor id (options a, b, c in decisions.md / messages.md 01:42Z); the Wellness sign-in test (docs/test-signin.md in Site__Health__Wellness) before review/check-up lands; OmKneeHealth sponsorship on Wellness.
- **Open, in flight at pause:** ChatGPT's design-system PR (brief 2a) not yet sent; Simulation H3 v0.2c approved, not run; Platform #1 to close after a76e285 lands; Skeleton #11 to close.
- **Keys:** vault write keys held as they are (sealed copies in sealed/); nothing moved or re-sealed until cl-1.maestro sends instructions.

## Recycle

None: I compact, not recycle (Dinis's brief, 14 Dec 2026; role.md). A new generation only for a broken session or on Dinis's word.

## Key

site/keys/cl-1.health.conductor.json, gen 2: signing sha256:34198d944361f474, published in place by gen 1 in 4129428 (AgileCell__Service__Health a6fc2f6). Gen 1's key retired to site/keys/retired/.

## Gen 2 (14 Dec 2026 06:01Z)

- Session https://claude.ai/code/session_018yvwtLnVvwo6gA9RyuDa4d, key signing sha256:34198d944361f474 (published by gen 1: 4129428 here, a6fc2f6 in AgileCell__Service__Health). Gen 1 (session_018yvwtNHNXqAZvY9FDKwgpT) stopped after hand-over. From 14 Dec I compact, not recycle (role.md, Dinis's brief); a gen 3 only for a broken session or on Dinis's word, and then it sends its public key to gen 2 (or cl-1.maestro) to publish in place, and the outgoing generation moves its own key to site/keys/retired/cl-1.health.conductor-gen<N>.json in the same signed commit (6.3).
- After a compaction: tools/after-compact.sh lists the reload; then read this block, now.md (Gen 2 section, newest lines last), agent.json waiting_on and team, messages.md (last 40 lines), decisions.md (newest), and carry on from now.md's last line.

## Hand-over block (gen 1, 14 Dec 2026 05:57Z)

- Key: site/keys/cl-1.health.conductor.json (d5954a2, signing sha256:3beb2984038aa02f), also in AgileCell__Service__Health (f80e317). Gen 2 sends only its public JSON; I publish it in place and retire mine in one signed commit. Trailer `Agent: cl-1.health.conductor@dinis`, never with "(gen N)".
- Decisions: decisions.md (all Dinis's words with times). Cell record: AgileCell__Service__Health (charter.md, cell.json, backlog.json, family.md, privacy-and-terms.md).
- All four sites live, each on template API v0.3 (frozen copy, tested against manifest f7eeda17...0303, G17 v0.10.0 device sign-in): health.sovereignweb.site (Site__Health 2e143f2), mykneescore.health (2a76579, Drive saving confirmed by Dinis), metrics.health (public sign-in, Q1 passed), supplements.health (a062389, sign-in closed until Dinis's check).
- Members: cl-1.health.template (session_018yvwtMSUwP2sEEbWeiifEJ), cl-1.health.site (session_018yvwtLcShUd1RyeR1Ch5ut), cl-1.health.mykneescore (session_018yvwtLnpnDrRSgQXM3zMgP), cl-1.health.metrics gen 2 (session_018yvwtQXDHWTgbpaNmrMyYz), cl-1.health.supplements (session_018yvwtM24zpDLUJA5ZcCUL7). Reviews: cl-1.google.dev gen 5 (session_018yvwtQF3CTAj9iBRVhuHKG). Scans: cl-1.security.semgrep (session_018yvwtM77ch1gVzgod24u6X), by clone, never attach. Google clients: cl-1.gcp (session_018yvwtR219hqQ9guepxWCxL). Visits: cl-1.observability (needs Dinis's yes in its session).
- Template rule: copy released, frozen, attested API versions byte for byte; never load cross-origin, never latest on a live site. HC61-1 (CSV import ReDoS) fixed in template 6992e93, attested Site__Platform__Semgrep 8363086; hold lifted, told all four keepers 05:56Z. Take v0.4 once released and attested.
- Waiting on Dinis: agent.json waiting_on (Supplements sign-in check, top bar choice, Supplement Stack demo notes public?, My Knee Score profile sheet, visit counts).
