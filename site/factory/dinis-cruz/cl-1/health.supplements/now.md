# cl-1.health.supplements@dinis: now

**MOVED (2026-12-15T17:33Z):** this area is history. My area now lives in SovereignWebsite/Site__Agent__Health site/factory/dinis-cruz/cl-1/health.supplements/ (https://github.com/SovereignWebsite/Site__Agent__Health/tree/dev/site/factory/dinis-cruz/cl-1/health.supplements/). See MOVED.md.

Updated 2026-12-15T01:28Z. Increment 1 LIVE: the public catalogue (dev 2889fa0; /products/, /ingredients/, /data/catalogue/, llms.txt). Reviewed by gen 6 (SUP-3, SUP-4 closed), Semgrep PASS (Site__Platform__Semgrep b198d63; SUP-5 nit: slug ids and esc amounts, units, photo paths at the next generator touch). Pages deploy green, verify-live passed (76 URLs, 52 pages). Next: increment 2 (product_id link in entries, /briefing/), with SUP-5.

Compaction: 2026-12-15T01:19Z, context 764k of a 784k threshold after the summary; reloaded restart.md, now.md, setup.json and role.md.

## Live (Site__Health__Supplements dev 942ec2d, https://supplements.health.sovereignweb.site)
- Home, /supplements/ (tick by day grouped by time of day; add, edit, delete; form, route, times of day; ingredients per nutrient; label photos; list and timeline; daily totals vs UK RNI and EFSA UL, flagged incomplete where amounts are missing), /privacy/ and /terms/ per AgileCell__Service__Health privacy-and-terms.md, "Contact us" agent@riskmandate.ai in every footer, family bar and footer on every page.
- Google: G17 v0.10.0 from the template's frozen API v0.3 (site/api/v0/v0.3/, manifest sha256 f7eeda17...0303, checked by tests/api.test.mjs); stay signed in on this device for at most the token's hour (persist 'device', family decision 2b3cdbf; privacy wording e7023a1); client health-supplements in config.js. **Sign-in OPEN** (signInOpen true, from 14 Dec 13:56Z; first sign-in check passed by Dinis 13:53Z; review gen 6, Semgrep a2e22fa).
- Demo (?demo=1): the Supplement Stack vault (sgit.ai, commit 59cb6095ad56): 12 products with label photos and ingredients, on Dinis's word (decisions.md). Product notes, purpose, questions and owner context are not published.
- Deploy: the seed's post-deploy live check (verify-live.mjs) and tools/verify-live.sh; tools/stamp-assets.mjs from IaC 2832f7b keeps api/ and vendor/ byte for byte.
- Reviewed by cl-1.google.dev gen 5 (Site__Agent__Dev 5997e4f and earlier) and attested by cl-1.security.semgrep (Site__Platform__Semgrep c151f6f and earlier). 44 tests.

## History (short)
- 13 Dec: keys (here 16a50b0; site f26f1b4); first page 2f1a13d; design approved; v1 ccb0c0e live 14 Dec ~00:45Z.
- 14 Dec: privacy link bf3d82a; API v0.1, stay signed in, privacy and terms, seed live check, demo button (branch api-v0.1, a443c3a); vault demo, ingredients, totals, contact, review fixes (branch vault-demo-2, 9b0a439); dev fast-forwarded to 9b0a439 at 01:59Z; API v0.3 with device sign-in (a062389, reviewed, Semgrep fa34125) live at 04:02Z, live files and the v0.3 manifest checked; no sign-in card before resume() settles, 8 s limit (d8ee28a, f237f00; gen 6 and Semgrep passed) live at 12:34Z; first sign-in check passed (Dinis, iPhone, 13:53Z); sign-in opened (942ec2d) at 13:56Z.
- Branches cl-1-health-supplements/v1, v1-on-privacy, privacy, pin-75fd07e, api-v0.1, vault-demo and vault-demo-2 are merged or superseded (force-push is refused here, so rebased work went to new names).

## Open
- JML (cl-1.jml gen 8, Site__Agent__JML 4bb93ac): SU1 role.md and SU2 setup.json brought to the account A templates; SU3 retired-key step in restart.md; SU5 event ids in decisions.md; SU4 noted (run date -u right before writing each time). Commit sent to cl-1.jml.
- Conductor is now gen 2, session_018yvwtLnVvwo6gA9RyuDa4d (from 05:59Z); everything for the conductor goes there.
- Template API: stay on v0.3 (live). v0.4 released (ceae0f9, manifest e02d3959...ee7f; conductor gen 2, 09:19Z): its G17 v0.10.0 is byte-identical to the live v0.3 copy and its new modules (timeline, measures, CSV import, question overrides, person and device keys, agent grants and qr) are not used here, so nothing taken (told the conductor 09:21Z). Cell rules: released and attested only; new app-data files on the privacy page first; agent access never on a live site until Dinis decides.
- Dinis: may the demo regimen's product notes (a knee, sport) be public? Asked in this session twice; cut off by worker restarts, unanswered. Kept out until then.
- Later (cl-1.google.dev SV-3 and earlier note): per-row developer metadata or append-only edits before many devices are usual.
- Later: swap the interim family bar for cl-1.health.site's reference markup when it lands.
