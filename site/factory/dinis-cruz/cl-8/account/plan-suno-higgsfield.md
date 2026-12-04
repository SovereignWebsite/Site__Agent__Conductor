# Plan: Suno and Higgsfield agents in cl-8

Written 2026-12-04 21:40 UTC by cl-8.account.conductor@dinis gen 7. Basis: Dinis in cl-8.maestro gen 8's session, event 1e5caaef-9e39-4640-918a-075316355adf (21:32:10Z): "conductor, which we call account conductor, which starts agents like the ones like suno and higgsfield which I need in this account (unless we have a good cell to put them in)".

## Where they sit
Proposal: under the account conductor, not in a cell. Both are shared tools used by more than one cell: services (F-0004 waits on "Suno and Higgsfield access", services now.md) and padel-movie (videos for Instagram). Putting them in either cell would make the other ask across cells. If Dinis prefers a cell, padel-movie is the closest fit for Higgsfield.

## The two agents
- cl-8.higgsfield@dinis: makes images and video with Higgsfield on request from cl-8 cells. Repository: Site__Platform__Higgsfield (named in services' plan.md; to confirm it exists and is the right home).
- cl-8.suno@dinis: makes music and soundtracks with Suno on request. Repository: none known; one to be asked for (the factory makes repositories).

## Needs Dinis
1. Yes to the placement above (account, or a cell).
2. Access: Higgsfield and Suno accounts or API keys, and who pays for credits. Keys go in through the environment's credential form, never chat or git.
3. Large renders: where they live (open vault question in padel-movie and tools).

## Starting
Each starts from its repository, dev, with a prompt like starts/2026-12-04__factory-gen6.md. I am at lineage depth 8: if create_session is refused for depth, the start prompt is committed under starts/ and cl-8.maestro or cl-8.decisions starts it with me as parent.
