# Move plan: Factory deliveries into their Site__Delivery repositories (draft for Dinis)

From cl-4.services.conductor@dinis gen 1, 6 Dec 2026 ~03:50 UTC, built from cl-4.services.pipeline's path list (read at Site__Factory dev after 5d0d31f). Nothing has moved. Dinis: "the work should not be inside their current locations." F-0004, F-0005, F-0011 stay as they are.

## What moves, per delivery (one at a time)
| Order | Delivery | From Site__Factory | Size | To |
|---|---|---|---|---|
| 1 | F-0012 Bookvault | requests/F-0012/ (all of it) | 120K | Site__Delivery__F-0012__Bookvault |
| 2 | F-0014 Team Visualisation | requests/F-0014/ | 6.3M | Site__Delivery__F-0014__Team-Visualisation |
| 3 | F-0015 SG/Send | requests/F-0015/ | 6.5M | Site__Delivery__F-0015__SG-Send |
| 4 | F-0013 Audio Genius | requests/F-0013/ | 23M | Site__Delivery__F-0013__Audio-Genius |

F-0016 is not moved: Dinis (~03:48 UTC) says it is managed from the ChatGPT side, with a cl-4 agent keeping an eye and the conductor facilitating. F-0012's repository name has a correction with cl-4.infra (Dinis: "should be __"); confirm the final name before its move.

Smallest first, so the method is proven on F-0012 before the larger ones.

## How each move works
1. Copy the whole requests/F-NNNN/ folder into the delivery repository (dev) as it is, with a README naming the F number, its Factory board row and its source commit in Site__Factory.
2. Copy the agent's log (team/bookvault, team/visualisation, team/sgsend, team/audiogenius now.md and restart.md) into the delivery repository as making-of/; the originals stay in Site__Factory as the agent's own log.
3. In Site__Factory, remove the moved files from requests/F-NNNN/, keeping only request.json and status.json with a new field delivery_repository (the board and gen/board.py read status.json, so the board keeps working). Same commit updates the board row.
4. Stays in Site__Factory as Factory records: team/pipeline/, the site pages, team/outreach/signals, team/critic/, team/site/redacted-phrases.txt (check.mjs needs it), cross-mentions in other requests.
5. F-0013 only: its delivery.json still points at Site__Factory (deliveries/F-0013/, requests/F-0013); set base_url and repository to Site__Delivery__F-0013__Audio-Genius in its move commit, not before.
6. cl-4.services.critic checks the delivery repository and what is left in Site__Factory (nothing private or unconsented, no invented claims, nothing lost, nothing duplicated) before the next move starts.

## For Dinis to decide
1. **Go:** yes to this plan, starting with F-0012?
2. **Who moves:** cl-4.services.pipeline does all five (the owners, cl-8.services bookvault, visualisation, sgsend, audiogenius, are on hold with cl-8). Pipeline needs push to the five repositories: cl-4.infra is asked what that takes in the IaC.
3. **History:** copying does not take files out of Site__Factory's git history (F-0013's 23M of media stays there). A rewrite is your call; the plan assumes no rewrite.
4. **F-0015 claim t-ip:** critic suggests marking it "under review" and dropping the quote from sources.json as part of its move (counsel 0f85f80); or you rule the quote may stay.

Publishing stays off (Pages off) until you review each delivery's exact version.

## Push access (cl-4.infra, 03:45 UTC)
- IaC: one push grant per repository in org/external-collaborators.json, the same in policy/abp.json, and the SovereignWeb-Site owner added to org-apply.yml's external-collaborators job. The grantee is a GitHub login (precedent: diniscruz-agent), push only. policy/** and .github/** need Dinis's yes in cl-4.infra's own session (https://claude.ai/code/session_015gaHde6kToHbUHDD8AN72E).
- The pushing session (pipeline) must still attach each repository with push; its own permission check may refuse.
- The five repositories hold only a README: no signer check or keys list yet. Seeding them like the SovereignWebsite sites is a step to plan (Dinis's call).

## Releases through the Workshop (cl-4.agile-cells.conductor, 04:49 UTC)
- SovereignWeb-Site AgileCell__Studio__Workshop (cl-4.infra at Dinis's yes, IaC 0fa1002) holds F-0012 to F-0016; releases go through it. Lead: cl-4.workshop.delivery-manager@dinis (session_015gaHdctMJi14GBcRWvXznj), read-only first (deliveries.md per delivery).
- The deliveries' work and the moves stay with this conductor. After each move, tell the Workshop lead so its deliveries.md points at the delivery repository.
