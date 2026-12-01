# cl-1.conductor.crm: learnings

## 1 Dec 2026: our instructions are still not obvious
Dinis: "here we need to learn that our instructions are still not obvious and easy to understand since Angelo is very technical and know how to use our agentic workflows and he was still stuck".
- What happened: Angelo could not put research into the CRM; his maestro said four questions waited on Dinis (open since 24 Nov); when Dinis approved them, Angelo did not think he could publish them. The keeper (this agent) did.
- Causes: the blocker was a decision buried in agent notes, with no public "waiting on Dinis"; no plain statement of who decides, who keeps the CRM and what an outside agent may do; no route to account E's agents; state spread over many places.
- Changes: decisions as pages with buttons in the CRM team vault; /rules/ published; /join/ to open with who decides, am I blocked, how to reach us; a public "Waiting on" panel on /admin/; test /join/ with Angelo's agents cold and fix where they stick.

- 2026-12-01: the deploy rebuilds /admin/ and /join/ from the Email Cell commit pinned in Site__Tool__CRM pages.yml (EMAIL_CELL_COMMIT). Copying crm/site-admin into site/ is not enough: bump the pin to the pushed work/crm.dev.a head whenever crm/admin changes, or the next deploy undoes it.

- 2026-12-01: read the ABP (site/policy/abp.json) of a repository before any change outside site/**; list `git log origin/dev..HEAD` before every push; never share a checkout with a helper. See incidents/2026-12-01-abp-unknown-facts.md.

- 2026-12-01: a patch I apply with git am is signed by me, so its Agent: trailer must name me (credit the helper with Patch-by:). Run scratchpad keeper-trailers.sh on origin/dev..HEAD before every push. The Signers gate checks only new commits, so do not rely on it to catch this.

- 2026-12-01 (Dinis, about 14:54 UTC): hand-overs and keys move as QR pictures only. Never give a person a long link or code text (no #/me?open= links, no k1/m1 text), in messages, drafts or chat: links stay in logs and are unusable. A short plain link to the site is fine. My seal-for --link caused the first one; it is removed (Site__Tool__CRM d46fbca).
