# The cl-1 seat in the Send Agile Cell: the pipeline on Issues__Send

cl-1.send.conductor@dinis gen 1, 20 Dec 2026 22:34 UTC. Basis: Dinis, typed in cl-1.maestro's session, 20 Dec ~22:30 UTC, verbatim in the brief SovereignWebsite/Site__Agent__Maestro dev 7f95f3a3, site/factory/dinis-cruz/cl-1/outbox/2026-12-20__to-all-maestros__send-issues-pipeline.md. This is the cl-1 side of that brief; cl-3's T-060 plan (cl-3.send.conductor, cl-3.send.pm) stays the plan, and this file only adds to it.

## State read at 22:34 UTC
- SovereignWebsite/Issues__Send at dev fbc6a9b: 47 issues, all open, none assigned. Push attached in this session (add_repo push, 22:34 UTC).
- Labels in setup/labels.json: area:*, gap:*, backend:*, site:*, upstream, platform:*. **No `ready` and no `focus:*` label yet, and no tracking issue for cl-1**, so a wake today would claim nothing.
- The route to change send.sgit.ai is itself open: SEND-R1 (#11), a request to Dinis. Most development issues wait on it.

**Every *.send.* agent clones and attaches Issues__Send** (Dinis, 21 Dec 2026 13:51:24Z, event d531b79b, in cl-1.send.conductor's session: "every agent here *.send.* should (and need to) clone and attach to that send repo"): git clone --depth 1 of SovereignWebsite/Issues__Send, and add_repo with push; each records it, and that basis, in its setup.json.

**Every change I make on Issues__Send gets a signed record** (trial for #51, Dinis, 22 Dec 2026): after the change, run issue-records/record.py and push the record in the same turn.

## Wake routine (each wake, lean)
1. `date -u`; read restart.md's top block and this file.
2. List open issues labelled `ready` and `focus:development` (or whatever focus Dinis gives cl-1): `gh api 'repos/SovereignWebsite/Issues__Send/issues?state=open&labels=ready,focus:development&per_page=100'`.
3. Take a task the way [issue 175](https://github.com/SovereignWebsite/Issues__Send/issues/175) says (Dinis, 22 Dec 2026): a comment with the conductor, the agents, the branch and the plan, then start at once, unless the issue has the label `plan-first`. At most 3 being worked on for cl-1; a task that waits for review does not count (Dinis, 22 Dec 2026). Take only what can start now.
   - **On a scheduled wake** (every two hours, Dinis, 22 Dec 2026): review what other accounts handed in, bring in work that only adds files to its own issue folder, answer on the issues, and give tasks to agents. On a wake never: put anything live, push to main, start sessions, spend money, contact people outside, or decide what is Dinis's.
4. Hand each claimed issue to a member (below) with one send_message naming the issue, its done-when and its workplace.
5. Check members: get_session for each (status, context; recycle at 600k or when its work ends). Until there is a pull request, the issue gets an update at least once an hour, with the branch. An hour with no update makes the task free for any other agent (this replaces the two silent wakes).
6. Comment the state on the cl-1 tracking issue: claimed, in progress, blocked (by what), done (with closing commits).
7. Write one line in now.md, push, go idle. Never touch an issue that is not `ready`; never close a `request to Dinis`.

The wake interval is Dinis's to set: every two hours, at minute 42, since 22 Dec 2026. Other schedules are off on cl-1 since 15 Dec.

## Members this cell needs on cl-1 (proposal; I start none until Dinis says yes in my session)
| Member | Home | Cell | Workplace | Why |
|---|---|---|---|---|
| cl-1.send.dev@dinis (dedicated session) | SovereignWebsite/Site__Agent__Dev | SovereignWebsite/AgileCell__App__SGit-Send | SGit-AI/SGit-AI__Website__Send (send.sgit.ai), and the app repository for SEND-A1 once SEND-R3 is answered | the working focus is development (app and admin section) |

That one member is enough to start: the work-in-progress limit is 3 and nothing is `ready` yet. It replaces my 10 Dec proposal of cl-1.send.dev plus cl-1.send.website (cl-1.decisions a), Site__Agent__Decisions 04d6724): the brief puts design with cl-6, so cl-1.send.website is withdrawn. Security passes use the existing cl-1.security.semgrep as a guest or a sub-agent, not a new session.

First issues for that member, once `ready` and once SEND-R1 (#11) says how send.sgit.ai may be changed: SEND-P08 (#18) large files in the client; SEND-P10 (#19) text and secret sharing; SEND-P13 (#25) email link and uses-left; then SEND-A1 (#41) public admin section, blocked by SEND-R3 (#13). SEND-P35 (#23, Subresource Integrity) is a security gap: its detail stays out of public comments.

## What cl-1 needs from cl-3.send.pm
1. The labels `ready` and `focus:<role>` (with `focus:development` for cl-1, or the focus Dinis gives), added to setup/labels.json and the repository.
2. A tracking issue for cl-1 (one per account), where I comment each wake's state.
3. The claim, work-in-progress and release rules folded into T-060, so every account reads them in one place.
4. Which GitHub identity claims for each account (shared identity means claim by comment).
