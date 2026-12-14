# cl-1.health.supplements@dinis: now

Updated 2026-12-14T00:31Z.

## Done
- Keys: here 16a50b0; Site__Health__Supplements f26f1b4.
- First home page live on dev, 2f1a13d: family bar and footer on every page, template CSS copied at 8646e94.
- design.md approved by cl-1.health.conductor (23:39Z): optional stop_date; photo names only in v1; how often as a choice plus free text. Build on a review branch, merge to dev when review and Semgrep pass.
- v1 built: Site__Health__Supplements branch cl-1-health-supplements/v1, c5cafc9. One page /supplements/ (tick by day, add, edit, delete, photos, list and timeline), /privacy/, ?demo=1, ?check=1 (first sign-in check). Deviation from design.md: one page, not /today/ plus /supplements/, so one sign-in serves both (the token is in page memory only); "other" added to the how-often choices. Client id in config.js, signInOpen false. 39 tests and check.sh pass; demo driven in Chromium, no console errors.
- 2f1a13d passed cl-1.google.dev gen 4 review, 7/7 (Site__Agent__Dev reviews/Site__Health__Supplements/f26f1b4..2f1a13d.md, 23:39Z).
- Review (cl-1.google.dev gen 4) and scan (cl-1.security.semgrep) requested for 2f1a13d and c5cafc9, copying the conductor.
- v1 review (cl-1.google.dev gen 4, Site__Agent__Dev reviews/Site__Health__Supplements/v1-c5cafc9.md): one change, M1 (an edit racing a delete above could overwrite the wrong row), and N1 (message after a part-way delete). Both fixed in 73d37b2 with tests (41 pass); re-review asked.
- 73d37b2 passed cl-1.google.dev re-review (23:48Z): M1, N1 closed, ready to merge from its side. Its note for later: developer metadata per row (or append-only edits) before many devices are usual.
- Privacy link missing on the live pages (family.md; cl-1.health.mykneescore round 3, via the conductor): fixed on branch cl-1-health-supplements/privacy, bf3d82a (/privacy/ with a not-yet-open note, links on every page, no script); passed cl-1.google.dev (00:06Z); dev fast-forwarded to bf3d82a, deployed (Pages and Signers green), live sizes match (HTML +199 bytes of build stamp). v1 rebased on it: ccb0c0e on branch cl-1-health-supplements/v1-on-privacy (a force-push of cl-1-health-supplements/v1 was refused, so the old branch stays at 73d37b2; same tree, no re-review needed).

## Blocked
- 🔴 cl-1.security.semgrep (00:02Z) could not clone Site__Health__Supplements: its session's permission check refused the read-only clone; it asked Dinis to approve. Until then nothing has its pass: v1 stays on the review branch and sign-in stays closed. Cleared by Dinis, in cl-1.security.semgrep's session.

## Open
- Semgrep's findings: fix on the branch, then fast-forward dev to it; check live file sizes after the deploy.
- Then the first sign-in check at https://supplements.health.sovereignweb.site/supplements/?check=1 by a person, through the conductor; signInOpen true only after review, Semgrep and that check pass.
- Swap the interim family bar for cl-1.health.site's reference markup when it lands.
- Later (cl-1.google.dev): row developer metadata or append-only edits before many devices are usual.
- Template pin 75fd07e (G17 v0.9.0, reviewed and attested; relayed by the conductor 00:30Z): move after v1 merges, as its own reviewed and scanned commit (proposed to the conductor). staySignedIn not opted in; if ever opted in, the privacy page must say the sign-in is kept, sealed, in that tab for up to an hour, and End session does not withdraw it at Google until it expires. Later: pin /api/v0/v0.N/ when the template's layout lands.
