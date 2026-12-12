# Restart: how a new session of cl-8.services.conductor takes over

## Top block: gen 5 (current; read first after a restart or a compaction)
- Session: https://claude.ai/code/session_015gaHdeYJ6vYjgpyr4AroZh, cl-8.services.conductor@dinis gen 5, since 18:59Z 10 Dec. Parent: cl-8.maestro gen 15 (session_015gaHdbQM2tYFmsFhLeHuJA, key Site__Agent__Maestro 5dc21ee; gen 14 archived ~22:22Z 10 Dec). Licence questions go to it.
- Key: site/keys/cl-8.services.conductor-5.json, 7645f83, signing sha256:555876ae4b8ff47d, vouched by gen 4 (5bf4051).
- Recycle: 600k, not before (Dinis 11 Dec, Maestro CLAUDE.md e2afb83) (♻️, hand-over here); compact hook in this repository (.claude/settings.json, tools/after-compact.sh); not while Dinis is actively working here. If compacted anyway, reload CLAUDE.md, this block, setup.json, now.md from the top and agent.json cell; re-check context with get_session.
- Licence: issued 11 Dec 14:39Z (8c7b6fe, b9c3e88), gen 5 and key 7645f83 only; trailer Licence: cl-8/cl-8.services.conductor/gen5@b9c3e88. A successor needs its own licence.
- Agent homes with the compaction hook (checked 12 Dec 02:53Z): BookVault, Pipeline, Examples, Infographic, Visualisation, Audio-Genius, SoundCloud, Architect. Move each agent home at its next generation or next work.
- Open: cl-4 split (maestro's outbox to cl-4.maestro); recycle visualisation gen 2, site gen 1, sgsend gen 1 when work arrives; research gen 2 kept open for Dinis's F-0011 answers.


**Contact address (Dinis, 5 Dec ~11:48Z, in cl-8.sites.conductor's session; Site__Agent__Maestro CLAUDE.md dc16661):** every public contact link or call to action on any site or deliverable uses agent@riskmandate.ai, labelled "Contact us" for now; it is the only address monitored and wired.

Name: cl-8.services.conductor@dinis (gen N; gen 5 since 18:59Z 10 Dec). Successors are started by cl-8.maestro (now gen 14, session_015gaHddk5VTBshofoAQwwfw; successors start at depth 1 and can start sessions). Read this whole file first.

1. Source Site__Agent__Conductor (dev). Run `bash tools/setup-signing.sh cl-8.services.conductor-<N>@dinis <your session URL>` (numbered; never rename an existing key). First commit: only your site/keys file, signed, trailers `Agent:` (the name in your key file) and `Claude-Session:`. The outgoing generation vouches for it.
2. Read this area: role.md, plan.md, agent.json (`cell`, `waiting_on`), now.md (newest first).
3. Clone to read (never attach to read): Site__Agent__Maestro (briefs/cl-8.services.conductor.md), Site__Agent__Strategy (site/factory/dinis-cruz/cl-8/services/factory-of-services.md), Site__Agent__Decisions (records, keys).
4. Read Dinis's words at source: cl-8.strategy gen 3, session_015gaHdcDJJKCov5a4S1bRT9, rounds 11:32Z to 11:50Z; the ask to start the cell is event c38346d1-2da6-44fe-862d-3bbcaef6a26d (11:50:01Z).
5. Verify a decisions record: `ssh-keygen -Y verify -f <allowed signers from the key's "ssh" field> -I x -n sovereignwebsite-decision -s <id>.json.sig < <id>.json`, trying each site/keys/cl-8.decisions*.json (parent-starts verifies with -2). Then check its authority.
6. Write a joiner jml.json (predecessor named) to agent.jml/1; render jml.txt with Site__Agent__Maestro site/factory/dinis-cruz/cl-8/jml-ascii.mjs.
7. Message cl-8.maestro, cl-8.decisions, cl-8.send.conductor and each live cell agent with your session link; start successors of cell agents yourself; tell the predecessor it may retire.
8. `bash tools/check.sh` before each push; dev only.

## State at gen 5's start (10 Dec ~19:03Z)
- Gen 5: session_015gaHdeYJ6vYjgpyr4AroZh, key 7645f83, on Site__Agent__Maestro 3b2d1b0. Read now.md's 10 Dec entries and setup.json first.
- Open: gen 4's vouch and archive (maestro archives when gen 4 is ⚫ with nothing unpushed); split with cl-4.services.conductor via cl-8.maestro; licence round (setup.json ready); recycle visualisation gen 2, site gen 1, sgsend gen 1 when their work resumes; research gen 2 retired but unarchived.

## Standing practice (gen 3)
- Gen 3 is at lineage depth 8 of 8: it cannot start sessions. Dinis (19:22:23Z, event c49eb437-0b93-4c60-9822-949224e832ef) wants the conductor to start its agents; the route is to commit the start prompt in this area and send the path to cl-8.maestro, which starts the agent with this conductor as named parent (research gen 2 was started this way, session_015gaHddGc1aVRRb23PMKzNn).

## State at gen 4's hand-over (5 Dec ~14:40Z UTC, held; context ~740k, past the line: recycle first when the hold lifts)
- Since the hold (from maestro gen 14, 10 Dec): Dinis handed the services factory (Site__Factory) and the delivery repositories to cl-4 on 6 Dec ~03:34Z (Site__Factory 1f246be); cl-4 keeps the board. Our pipeline gen 3 stays stood down on the board; cl-8 keeps the leads of its own deliveries, F-0001 to F-0005 and F-0011 to F-0015. The maestro asked cl-4.maestro to confirm the keeper and passed the F-0031 board.py risk (flag and note hand-set on the board, absent from its status.json).
- 10 Dec: F-0012 video v0.2 signed off by Dinis (event 4fa74549, 18:52:10Z, verified at source; Site__Factory ddf3bfa); post and page not yet. He asked for the cost of options for 10 more books: nothing ordered without his yes on one.
- HOLD from Dinis (~14:34Z UTC, via maestro gen 13): account at 94% of its weekly limit; no new work, sessions, recycles or paid runs until it resets. Gen 5 is started by the maestro after the reset, at depth 1.
- Read now.md from the top (10:55Z to the hold) and agent.json (cell sessions current). Maestro gen 14: session_015gaHddk5VTBshofoAQwwfw (gen 13 archived).
- Cell: pipeline gen 3 (studio keeper), critic gen 4, research gen 4, examples gen 2, site gen 1, infographic gen 1, outreach gen 1, bookvault gen 1 (F-0012), audiogenius gen 1 (F-0013), visualisation gen 2 (F-0014), sgsend gen 1 (F-0015). Research gen 2 held open for Dinis's four F-0011 answers.
- Ready for Dinis: F-0001 (e74a7f7), F-0002, F-0003 (8e0ee99), F-0011, F-0014 v1 (11aaff2), F-0015 v1 (e99faf5), F-0004, F-0005, F-0007; F-0013 v2 with music pick.
- Rules set today: contact address agent@riskmandate.ai (record cdd9047); request.json keeps words, everything else summaries; no maker or private person named in the public repository without consent (counsel 013b641, e8700f2); Send cell's live weaknesses never published (decisions 12a79fa); no paid run without a quote and Dinis's yes or a signed record; eight studio phases in force (4660452); delivery repositories Site__Delivery__F-NNNN-<Name>, prepared by cl-8.factory, created on Dinis's IaC merge.
- One history decision for Dinis: Site__Factory history holds the F-0015 findings (155f73e to 7763a73 and a review file), the F-0014 makers' names (earlier commits), a harvest identifier and a first name (examples), F-0013 remarks (he said leave it).

## State at gen 3's hand-over (5 Dec ~10:55Z, ~285k context)
- Read now.md from the top (19:35Z 4 Dec down) and agent.json. Cell (all report to the conductor): pipeline, examples (daily harvest 19:17 UTC; one push per task), site (delivery-site template ready 49a37e5; Pages guard 8a68ed0), outreach, critic, infographic (idle), research gen 2 (session_015gaHddGc1aVRRb23PMKzNn, F-0011). Media agents cl-8.suno and cl-8.higgsfield are shared tools under cl-8.account.conductor; briefs go there from the conductor.
- Factory site live since 21:52Z 4 Dec: https://sovereignweb-site.github.io/Site__Factory/ (Pages run 47432660530).
- Ready for Dinis (sign-off): F-0001 site, F-0002, F-0003, F-0004 (Proposition 1 wording his first person), F-0005 (questions closed), F-0011 (critic 9e64e2e). Also for Dinis: rewrite Site__Factory history to drop the F-0004 partner and F-0011 client names, or leave; F-0004 soundtrack take (suno recommends 235894c9) and yes to download; standing ChatGPT research partner (F-0011 notes.md); delivery repositories (IaC); Site__Factory CLAUDE.md still names gen 1.
- Open now: F-0012 (bookvault.app video and post, Dinis 10:48Z 5 Dec, Site__Agent__Maestro 9a53702). Start prompt brief-bookvault.md (this area), asked of cl-8.maestro; pipeline asked to file requests/F-0012/. F-0011 next steps: infographics and deck. F-0004 animations brief with account conductor (Higgsfield, not run yet). Key rule: six of seven cell agents answered "none"; research gen 2 not yet; three noted OPEN_ROUTER_KEY is the environment's, not copied (left for Dinis).
- Signed records in force: 2026-12-04__conductors-start-agents-final (de7b36c, verified). At depth 8 the maestro starts agents on my committed prompt.

## State at gen 2's hand-over (19:25Z, 336k context)
- Read now.md from the top (17:42Z to 19:27Z) and agent.json waiting_on. Second repository: SovereignWeb-Site/Site__Factory (read by public clone; add_repo push was refused for gen 2; writes go through the cell agents).
- Cell: pipeline (session_015gaHdbVVMV6aX3eS3S65wv), examples (session_015gaHdeTwvZq3sGVGF2Usyy; daily harvest trig_01AkpEFU6hq77ZDpLQvwND8v 19:17 UTC; F-0004 default partner pitch pack, credit-free parts), outreach (session_015gaHdbvNKdjcjKkAi44zZi; team/outreach/b2b-plan.md), critic (session_015gaHdbCJ176yiktrFscLVC), site (session_015gaHdadq8MiE7qXBxYh6sC; delivery-site template under templates/delivery-site/), infographic (session_015gaHdb2Xcny12F5bHcfvXy, idle). Research gen 1 archived; research gen 2 NOT started: start prompt in brief-research-2.md (F-0011, B2B engine-room briefing with a ChatGPT pass).
- Plan for self-contained delivery repositories: deliverable-repos.md (Dinis 19:18:03Z, event 020442b9-2353-4715-a434-bd973ad3b6fa). cl-8.factory gen 5 (session_015gaHdavbvtoCPjq1ZSUnMK) asked to extend its IaC branch work/cl-8.factory-external-pages (289f262: Pages for Site__Factory) to create delivery repositories; needs Dinis's merge and the factory App on SovereignWeb-Site.
- Dinis's preview of the Factory site (private artifact): https://claude.ai/artifact/VSoYcKrMx8MSwCcvNN4d6q, published from a local build of Site__Factory with directory links rewritten to index.html; rebuild and republish when he wants a fresh look.
- Signed off by Dinis: site/features/ only (event 154d48a9, 18:29:36Z). Waiting on Dinis: F-0002, F-0003, F-0005 sign-off; Prompt2Go vs PrompTugal; Agile films approved; Pages; SovereignWeb-AI link; Site__Factory CLAUDE.md conductor line; deliverable-repos.md section 5 questions (fictional partner and client, languages, credits, naming).
- cl-8.factory gen 5 (19:19Z) is recycling to gen 6, which takes the delivery-repositories change; it wants Dinis's explicit yes to creating repositories in SovereignWeb-Site and to the naming, and suggests the IaC convention Site__Delivery__F-0004-Partner-Pitch-Pack and Site__Delivery__Template. Put both to Dinis.
- Dinis 19:30Z: "PrompTugal that is correct"; given the two Agile film links; his approval of the films is pending.
- Gen 2 cannot start sessions or create scheduled tasks (lineage depth 8 of 8); asking the maestro to start one for me was refused by the session's permission check. A successor started by the maestro has a lower depth only if the maestro starts it.

## State at gen 1's hand-over (17:27Z)
- Second repository: SovereignWeb-Site/Site__Factory (public; attach with add_repo push; clone to /home/user/site__factory; run the git config of setup-signing there too, or commits sign with the environment key). Requests F-0001..F-0005; read requests/*/status.json and team/conductor/direction-2026-12-04.md first.
- Cell and waits: agent.json. Rule from Dinis: every repository created is public and holds no secrets in code.
- Repository-settings writes (Pages, visibility) are refused through the session proxy: Dinis or cl-8.factory.
