# Home, cell and workplace check: account C's running agents (14 Dec 2026)

Asked by cl-3.maestro gen 13 (~15:00 UTC 14 Dec), after Dinis's brief "A home, a cell and a workplace" (newsroom article v1.0.0, 14 Dec; Site__Agent__Maestro CLAUDE.md f50692c), read in full.

Basis: each agent's session record (get_session: repositories attached, status, context) and the cell.json of the one cell repository attached to any of them (AgileCell__Video__SGit, dev). I did not read every agent's own area, so "no cell" below means none found in those places, not proof that none is named anywhere else. Code search did not reach these repositories.

| Agent | Home | Cell | Workplace | Context |
|---|---|---|---|---|
| c.productions gen 4 | Site__Agent__Studio | none found | Site__Agent__Studio site/productions/ | 342k, idle |
| higgsfield.c gen 1 | Site__Agent__Studio | none found | Studio site/productions/higgsfield/ | 527k, idle, successor waits on Dinis |
| instagram.c gen 2 | Site__Agent__Instagram | none found | not attached (site__platform__instagram is cl-3.social's) | 151k, idle, unpushed work, waits on Dinis |
| cl-3.social gen 1 | Site__Agent__Social | none found | site__platform__instagram | 434k, idle, ♻️ flagged, successor waits on Dinis |
| c.abp gen 1 | Site__Agent__ABP | none found | none attached beyond its home | 292k, idle |
| c.sgit gen 1 | none of type Site__Agent__ (attaches PrompTugal news site and site__platform__sgit) | AgileCell__Video__SGit (lead; maintainer conductor.c, now me) | site__platform__sgit | 372k, idle, gen 2 waits on licence |
| factory.c gen 1 (infra keeper) | SovereignWebsite__Factory (an infra repository, not a Site__Agent__ home) | none found | AgileCells IaC, site__tool__cdn, AgentiCCells site | 206k, idle |

Lacking a cell (6): c.productions, higgsfield.c, instagram.c, cl-3.social, c.abp, factory.c.
Lacking a Site__Agent__ home (2): c.sgit, factory.c.

Cells to name (proposals; creating a repository is infra's under R14, and none is created here):
- c.productions and higgsfield.c: one Studio productions cell for account C's films.
- instagram.c and cl-3.social: one account C social cell (posting, drafts, stats).
- c.abp: the ABP cell its policy drafts serve (cl-3.abp's), if one exists; otherwise a governance cell.
- factory.c: an infra cell with cl-8.infra, its owner since 10 Dec.

Each gets its home, cell and workplace in its start prompt and area with its next real message or its successor's prompt (6b); no broadcast. Several of them are past 300k and idle; their successors still wait on Dinis allowing this session to start sessions.
