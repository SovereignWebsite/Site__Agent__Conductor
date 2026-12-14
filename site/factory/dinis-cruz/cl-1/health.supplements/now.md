# cl-1.health.supplements@dinis: now

Updated 2026-12-14T12:26Z.

## Live (Site__Health__Supplements dev a062389, https://supplements.health.sovereignweb.site)
- Home, /supplements/ (tick by day grouped by time of day; add, edit, delete; form, route, times of day; ingredients per nutrient; label photos; list and timeline; daily totals vs UK RNI and EFSA UL, flagged incomplete where amounts are missing), /privacy/ and /terms/ per AgileCell__Service__Health privacy-and-terms.md, "Contact us" agent@riskmandate.ai in every footer, family bar and footer on every page.
- Google: G17 v0.10.0 from the template's frozen API v0.3 (site/api/v0/v0.3/, manifest sha256 f7eeda17...0303, checked by tests/api.test.mjs); stay signed in on this device for at most the token's hour (persist 'device', family decision 2b3cdbf; privacy wording e7023a1); client health-supplements in config.js. **Sign-in closed** (signInOpen false).
- Demo (?demo=1): the Supplement Stack vault (sgit.ai, commit 59cb6095ad56): 12 products with label photos and ingredients, on Dinis's word (decisions.md). Product notes, purpose, questions and owner context are not published.
- Deploy: the seed's post-deploy live check (verify-live.mjs) and tools/verify-live.sh; tools/stamp-assets.mjs from IaC 2832f7b keeps api/ and vendor/ byte for byte.
- Reviewed by cl-1.google.dev gen 5 (Site__Agent__Dev 5997e4f and earlier) and attested by cl-1.security.semgrep (Site__Platform__Semgrep c151f6f and earlier). 44 tests.

## History (short)
- 13 Dec: keys (here 16a50b0; site f26f1b4); first page 2f1a13d; design approved; v1 ccb0c0e live 14 Dec ~00:45Z.
- 14 Dec: privacy link bf3d82a; API v0.1, stay signed in, privacy and terms, seed live check, demo button (branch api-v0.1, a443c3a); vault demo, ingredients, totals, contact, review fixes (branch vault-demo-2, 9b0a439); dev fast-forwarded to 9b0a439 at 01:59Z; API v0.3 with device sign-in (a062389, reviewed, Semgrep fa34125) live at 04:02Z, live files and the v0.3 manifest checked.
- Branches cl-1-health-supplements/v1, v1-on-privacy, privacy, pin-75fd07e, api-v0.1, vault-demo and vault-demo-2 are merged or superseded (force-push is refused here, so rebased work went to new names).

## Open
- Sign-in card before resume (My Knee Score defect pattern, conductor gen 2 12:23Z): fixed on branch cl-1-health-supplements/resume-card: d8ee28a passed cl-1.google.dev gen 6 with SUP-2 (no time limit on resume), fixed in f237f00 (8 s limit, then Sign in offered; late resume still taken). Delta review and Semgrep of a062389..f237f00 requested. Merge before the first sign-in check.
- Conductor is now gen 2, session_018yvwtLnVvwo6gA9RyuDa4d (from 05:59Z); everything for the conductor goes there.
- Template API: stay on v0.3 (live). v0.4 released (ceae0f9, manifest e02d3959...ee7f; conductor gen 2, 09:19Z): its G17 v0.10.0 is byte-identical to the live v0.3 copy and its new modules (timeline, measures, CSV import, question overrides, person and device keys, agent grants and qr) are not used here, so nothing taken (told the conductor 09:21Z). Cell rules: released and attested only; new app-data files on the privacy page first; agent access never on a live site until Dinis decides.
- Dinis: may the demo regimen's product notes (a knee, sport) be public? Asked in this session twice; cut off by worker restarts, unanswered. Kept out until then.
- First sign-in check by a person at https://supplements.health.sovereignweb.site/supplements/?check=1 (through the conductor); then a commit setting signInOpen true, sent to review and Semgrep before it goes to dev.
- Later (cl-1.google.dev SV-3 and earlier note): per-row developer metadata or append-only edits before many devices are usual.
- Later: swap the interim family bar for cl-1.health.site's reference markup when it lands.
