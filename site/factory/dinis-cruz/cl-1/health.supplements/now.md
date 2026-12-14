# cl-1.health.supplements@dinis: now

Updated 2026-12-14T03:56Z.

## Live (Site__Health__Supplements dev 9b0a439, https://supplements.health.sovereignweb.site)
- Home, /supplements/ (tick by day grouped by time of day; add, edit, delete; form, route, times of day; ingredients per nutrient; label photos; list and timeline; daily totals vs UK RNI and EFSA UL, flagged incomplete where amounts are missing), /privacy/ and /terms/ per AgileCell__Service__Health privacy-and-terms.md, "Contact us" agent@riskmandate.ai in every footer, family bar and footer on every page.
- Google: G17 v0.9.0 from the template's frozen API v0.1 (site/api/v0/v0.1/, manifest sha256 7765e2d4...e3a, checked by tests/api.test.mjs); stay signed in across a reload (persist 'tab', Dinis f768ac6); client health-supplements in config.js. **Sign-in closed** (signInOpen false).
- Demo (?demo=1): the Supplement Stack vault (sgit.ai, commit 59cb6095ad56): 12 products with label photos and ingredients, on Dinis's word (decisions.md). Product notes, purpose, questions and owner context are not published.
- Deploy: the seed's post-deploy live check (verify-live.mjs) and tools/verify-live.sh; tools/stamp-assets.mjs from IaC 2832f7b keeps api/ and vendor/ byte for byte.
- Reviewed by cl-1.google.dev gen 5 (Site__Agent__Dev 5997e4f and earlier) and attested by cl-1.security.semgrep (Site__Platform__Semgrep c151f6f and earlier). 44 tests.

## History (short)
- 13 Dec: keys (here 16a50b0; site f26f1b4); first page 2f1a13d; design approved; v1 ccb0c0e live 14 Dec ~00:45Z.
- 14 Dec: privacy link bf3d82a; API v0.1, stay signed in, privacy and terms, seed live check, demo button (branch api-v0.1, a443c3a); vault demo, ingredients, totals, contact, review fixes (branch vault-demo-2, 9b0a439); dev fast-forwarded to 9b0a439 at 01:59Z.
- Branches cl-1-health-supplements/v1, v1-on-privacy, privacy, pin-75fd07e, api-v0.1, vault-demo and vault-demo-2 are merged or superseded (force-push is refused here, so rebased work went to new names).

## Open
- Dinis: may the demo regimen's product notes (a knee, sport) be public? Asked in this session twice; cut off by worker restarts, unanswered. Kept out until then.
- First sign-in check by a person at https://supplements.health.sovereignweb.site/supplements/?check=1 (through the conductor); then a commit setting signInOpen true, sent to review and Semgrep before it goes to dev.
- Template API v0.2 (Site__Template__Health-Check 3172831, manifest 94edd546..., reviewed, attested Site__Platform__Semgrep 1626683): next follow-up; configure({...}, { lock: true }).
- Template API v0.3 (Site__Template__Health-Check 8fd6e02, manifest f7eeda17..., reviewed, attested Site__Platform__Semgrep 196b9a7; cl-1.health.template 03:55Z): adds G17 v0.10.0 persist 'device' (privacy wording required if used), entry-log.mjs, enc3 cells, driveStore.sheet(). Choose v0.2 or v0.3 for the next move with the conductor; v0.1 stays valid meanwhile.
- Later (cl-1.google.dev SV-3 and earlier note): per-row developer metadata or append-only edits before many devices are usual.
- Later: swap the interim family bar for cl-1.health.site's reference markup when it lands.
