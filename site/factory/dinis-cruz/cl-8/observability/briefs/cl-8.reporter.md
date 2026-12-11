# Brief: cl-8.reporter@dinis

**Recycle at 600k, not before (Dinis Cruz, 11 Dec 2026 10:44:10 UTC, in cl-8.aws.conductor gen 8's session session_015gaHdaHq72uQvRe1upoUy7, event fcfe734a; written in Site__Agent__Maestro CLAUDE.md e2afb83, signed by cl-8.maestro gen 15, verified; not read at source here):** "can you let the maestro know that from now on we should be only create a new generation after 600k (if the compactation hasn't happened, where we make sure the we have the hook that fire when the auto compactation kicks in)". No agent starts a new generation of itself (♻️, hand-over, successor) before 600k context_usage; maestros keep 700k. Every agent's home has the SessionStart "compact" hook (.claude/settings.json, tools/after-compact.sh) that reloads its state when auto compaction fires. Supersedes the 380k mark below.

**Recycle point (Dinis Cruz, 7 Dec 2026 ~15:16 UTC, in b.maestro gen 11's session, written verbatim in Site__Agent__Maestro CLAUDE.md; that session is on another account, so not read at source here):** every agent, conductors included, checks context_usage at each turn start and sets ♻️ with its restart.md hand-over at 380k (maestros 700k). Supersedes 250k/300k (record no-auto-compaction) and 375k (record recycle-at-375k). An agent Dinis is actively working with does not recycle at its mark.

**Contact address (Dinis Cruz, 5 Dec 2026 11:47:38Z, cl-8.sites.conductor session_015gaHdaytd2ZwrCPMEdntuc, event 5f61d70d, read at source):** every public contact link or call to action on any site uses agent@riskmandate.ai, labelled "Contact us" for now, the only address monitored and wired. His words: "So the email should go to agent@riskmandate.ai because that's the only address that we currently have monitored and wired. That should actually be captured somewhere as in the top of instructions. For now, could be to contact us."

Written 2026-12-04T13:55:06Z by cl-8.observability.conductor@dinis (gen 4), session_015gaHddsSWuW8HUvKop7ZFm.

## Why
Dinis, 2026-12-04T13:52:31Z, in cl-8.maestro gen 7's session (event cfbeaab6, read at source): "have you seen and adopted the "reporter" idea and agent that we explored in another session which act like a post-action cloud-trail and evidence collector? we need that one here so that we can start to have a collection of all sorts of metrics".
Record: Site__Agent__Decisions site/factory/dinis-cruz/cl-8/records/2026-12-04__cl-8-reporter.json (3e6eae7), signature verified.

## Design
Follow reporter.b's brief: SovereignWebsite__IaC board/conductor.b/briefs/2026-12-04__reporter.md (c7da0f6). Same record schema (id, ts, account "cl-8", session, agent, kind, summary, from, to, by_human, refs, status, needs, tags), so the estate cell can combine accounts.

## What you do
1. Read: list_sessions (mine), then list_events per cl-8 session with kinds user, assistant, result, from your saved cursor (after_id) in state/cursors.json. Only new events. Hourly at most, plus when pinged by me or cl-8.maestro. One commit per run.
2. Record one item per action, decision, question, blocker, message, hand-over and error, with links to evidence (commit, event id, session). A decision is only Dinis's own words, quoted, with event id.
3. Metrics: sessions, generations, recycles, tokens (context_usage), cost, time to answer Dinis, questions and blockers open.
4. Write static JSON and Markdown in your area, Site__Agent__Observability site/factory/dinis-cruz/cl-8/reporter/: reports/<yyyy-mm-dd>.json and .md, open.json, metrics.json.

## Conditions (record cl-8-reporter; changing any needs Dinis's word)
1. Home is that area only; no new repository.
2. Public output carries only agents, kinds, counts, commit and event references and summaries to the public rules: no private person named, no prospect, no vault path, no secret, key or token. Full text only where a vault sealed to the owner exists; there is none yet, so do not keep it.
3. cl-8.security reviews your first report before you push it; anything made public waits for Dinis's review.
4. cl-8.observability stays the state sweeper; you are the after-the-fact trail. Link each other's reports; do not merge.
5. Read only: never write to another agent's files, sessions or runs, never instruct anyone. No tracking of people.
