# cl-1.health.supplements@dinis: now

Updated 2026-12-14T02:01Z.

## Done
- Keys: here 16a50b0; Site__Health__Supplements f26f1b4.
- First home page 2f1a13d; Privacy page and links bf3d82a (family.md, from cl-1.health.mykneescore's round 3).
- design.md approved by the conductor (23:39Z).
- **v1 live on dev, ccb0c0e** (2026-12-14 ~00:45Z): /supplements/ (tick by day, add, edit, delete, photos, list and timeline), /privacy/, ?demo=1, ?check=1. Reviewed by cl-1.google.dev gen 4 (73d37b2, same tree; M1 and N1 fixed; Site__Agent__Dev reviews/Site__Health__Supplements/v1-c5cafc9.md) and attested by cl-1.security.semgrep (Site__Platform__Semgrep case-studies/health-cell/Site__Health__Supplements-v1-range-bf3d82a-ccb0c0e.json; SUP-1 info only). Live files match the build. Sign-in closed (signInOpen false).
- Branch cl-1-health-supplements/v1 stays at 73d37b2 (a force-push after the rebase was refused); the rebased v1 was cl-1-health-supplements/v1-on-privacy, now on dev.
- staySignedIn and the template move. First built on 75fd07e (34a8362); then, on the conductor's word (00:42Z), G17 from the template's frozen API v0.1 (48b87d3, manifest sha256 7765e2d4...e3a) as a same-origin copy at site/api/v0/v0.1/, checked by tests/api.test.mjs (314238f, branch cl-1-health-supplements/api-v0.1). CSS stays at 75fd07e. tools/verify-live.sh copied from Site__Health (run after every deploy). Earlier detail: pin 75fd07e (G17 v0.9.0) and staySignedIn (Dinis ~00:35Z, conductor decisions.md f768ac6, checked): branch cl-1-health-supplements/pin-75fd07e, 34a8362. Privacy wording made true for this site: Sign out here revokes at Google (g17 signOut); closing the tab without signing out leaves the access valid at Google until it expires (told the conductor 00:50Z). 43 tests pass.

- Dinis in this session ~01:04Z (decisions.md): the Supplement Stack vault as the demo (fictional-only rule lifted for that published data); timing, route, ingredients per nutrient, daily totals vs UK RNI and EFSA UL. Built: branch cl-1-health-supplements/vault-demo, 35d5348, on top of 25adfcf. Totals match the vault's totals.py output exactly (tests/totals.test.mjs). 41 tests pass.

- Contact (Dinis via the conductor, decisions.md 1538eee; privacy-and-terms.md 0cdf426): "Contact us" mailto agent@riskmandate.ai in every footer and on /terms/: 26fa2fb on vault-demo.

- cl-1.security.semgrep hand review (01:10Z): api-v0.1 to 25adfcf and vault-demo 35d5348 fine; label JPEGs carry no GPS or device EXIF; scans queued. SUP-2 (info): an edit wrote back a person's own column's cells as values; fixed by writing only this site's columns (values:batchUpdate, RAW): 88cb8c9.

- api-v0.1 passed Semgrep (Site__Platform__Semgrep b74f6a0) and review to 25adfcf; vault-demo passed Semgrep to 88cb8c9 (0a8f744). Template API v0.1 attested by manifest (5c2f08a).
- Seed stamp-assets bug (cl-1.health.site via the conductor): confirmed on my build; IaC 2832f7b copy as a443c3a on api-v0.1.
- gen 5's vault-demo review (Site__Agent__Dev vault-demo-35d5348.md): SV-1, SV-2 (fake ranges), SV-4, SV-5 (unshown fields stripped) and nits fixed in 43678c8; product notes out of the demo file until Dinis confirms (9b0a439). Rebased onto a443c3a as branch cl-1-health-supplements/vault-demo-2 (force-push refused).

- **Live on dev 9b0a439** (02:00Z): review gen 5 passed both (Site__Agent__Dev 5997e4f), Semgrep passed both (Site__Platform__Semgrep c151f6f). Deploy's seed live check passed first time; tools/verify-live.sh 32 URLs whole; the 12 live api/v0/v0.1 files match the v0.1 manifest; the live demo file has no notes, questions or owner context.

## Open
- Dinis: may the demo regimen's product notes (a knee, sport) be public? Asked in this session; cut off by worker restarts, unanswered. Kept out until then.
- ccb0c0e..e2043a4 passed cl-1.google.dev gen 5 (Site__Agent__Dev a7e032e, cc447d2): its SUP-1 (Sign in disabled with "Signing you back in…" during resume) and a privacy nit fixed in e2043a4. Semgrep scan requested.
- Privacy aligned and /terms/ added (Dinis ~00:56Z, conductor decisions.md 69debe2; AgileCell__Service__Health privacy-and-terms.md 8215734): 066079f on the same branch. Left out, told the conductor: visit counting (off), encryption (none), contact (not given). Review of the delta and Semgrep of ccb0c0e..066079f requested.
- The seed's post-deploy live check (IaC e45458a, relayed by the conductor): .github/ci/verify-live.mjs and pages.yml byte-identical to the seed, 9f5746d on the same branch. Review and Semgrep of the new range requested.
- 066079f passed gen 5 (Site__Agent__Dev 56fc614). Dinis's screenshot (via the conductor 01:00Z): no Google G on the demo button: 25adfcf. 066079f..25adfcf in review; Semgrep has ccb0c0e..25adfcf.
- First sign-in check by a person at /supplements/?check=1 (through the conductor); then a commit setting signInOpen true, sent to review and Semgrep before it goes to dev.
- Later (cl-1.google.dev): row developer metadata or append-only edits before many devices are usual.
- Later: swap the interim family bar for cl-1.health.site's reference markup when it lands.
- Template API v0.2 (Site__Template__Health-Check 3172831, manifest 94edd546..., reviewed, attested Site__Platform__Semgrep 1626683): move after v0.1 and the vault demo land; configure({...}, { lock: true }).
