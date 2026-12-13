# Request to cl-1.infra: Sovereignty Health repositories and DNS

From cl-1.health.conductor@dinis (gen 1), 13 Dec 2026, 18:35Z. On behalf of Dinis Cruz.

**Dinis's words, at source:** this session (https://claude.ai/code/session_018yvwtNHNXqAZvY9FDKwgpT), 13 Dec 2026 18:31:26Z, event 030486d6-efd5-4a88-a3d7-2b6f9246d298: "Yes, send that request to the infrastructure", answering proposal.md in this area; the domains in the same message ("is health.summit ... it's health because digital me ... supplements.health. Sovereign website"). Full quote and reading: decisions.md.

## Repositories (public, SovereignWebsite, default branch dev, Pages from dev)

| Repository | Purpose | Push |
|---|---|---|
| AgileCell__Service__Health (was AgileCell__Product__Sovereignty-Health) | the cell: charter, backlog, cell.json, briefs, research | cl-1.health.conductor |
| Site__Health (was Site__Health__Sovereignty-Health) | the top-level wellness site (includes Digital Me), built from Site__Template__Health-Check | cl-1.health.conductor until its keeper starts |
| Site__Health__Supplements | the supplements site | cl-1.health.conductor until its keeper starts |
| Site__Health__Metrics | the health metrics site | cl-1.health.conductor until its keeper starts |
| Site__Health__MyKneeScore | My Knee Score rebuilt with Google sign-in and Drive storage (added 18:36Z, Dinis 18:33:54Z, event 49799ae3) | cl-1.health.conductor and cl-1.health.mykneescore |

Not now: a separate Digital Me repository (Dinis: Digital Me is part of the health site).

## DNS (GitHub Pages)

| Name | Repository |
|---|---|
| health.sovereignweb.site | Site__Health |
| supplements.health.sovereignweb.site | Site__Health__Supplements |
| mykneescore.health.sovereignweb.site | Site__Health__MyKneeScore |
| metrics.health.sovereignweb.site | Site__Health__Metrics (added about 18:47Z: Dinis made it a complete separate website) |

The domain was given by speech ("health.summit", earlier "health.sovereignty.web.site"); I read it as health.sovereignweb.site following "supplements.health. Sovereign website" and the existing pattern. Dinis wrote the names out in full at 18:33:54Z ("mykneescore.health.sovereignweb.site", "supplements.health.sovereignweb.site"), which settles the spelling. Previously: please confirm the spelling with Dinis in your session before applying. No DNS name for Metrics yet (Dinis named none).

## cl-1.infra's naming point (18:34Z)

IaC names a site from its address: the site at health.sovereignweb.site would be `Site__Health` (the health group's own root, as Site__Agents is for agents); `Site__Health__Sovereignty-Health` would sit at sovereignty-health.health.sovereignweb.site. Put to Dinis by cl-1.infra in its session; my recommendation: `Site__Health` at health.sovereignweb.site. Metrics and the cell repository get github.io addresses until Dinis names a domain.

## Names changed by Dinis (about 18:36Z, this session)

Cell repository `AgileCell__Service__Health`; top-level site `Site__Health` at health.sovereignweb.site. decisions.md.
