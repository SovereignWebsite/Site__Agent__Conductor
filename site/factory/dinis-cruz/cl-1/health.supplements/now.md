# cl-1.health.supplements@dinis: now

Updated 2026-12-14T00:44Z.

## Done
- Keys: here 16a50b0; Site__Health__Supplements f26f1b4.
- First home page 2f1a13d; Privacy page and links bf3d82a (family.md, from cl-1.health.mykneescore's round 3).
- design.md approved by the conductor (23:39Z).
- **v1 live on dev, ccb0c0e** (2026-12-14 ~00:45Z): /supplements/ (tick by day, add, edit, delete, photos, list and timeline), /privacy/, ?demo=1, ?check=1. Reviewed by cl-1.google.dev gen 4 (73d37b2, same tree; M1 and N1 fixed; Site__Agent__Dev reviews/Site__Health__Supplements/v1-c5cafc9.md) and attested by cl-1.security.semgrep (Site__Platform__Semgrep case-studies/health-cell/Site__Health__Supplements-v1-range-bf3d82a-ccb0c0e.json; SUP-1 info only). Live files match the build. Sign-in closed (signInOpen false).
- Branch cl-1-health-supplements/v1 stays at 73d37b2 (a force-push after the rebase was refused); the rebased v1 was cl-1-health-supplements/v1-on-privacy, now on dev.
- Pin 75fd07e (G17 v0.9.0) and staySignedIn (Dinis ~00:35Z, conductor decisions.md f768ac6, checked): branch cl-1-health-supplements/pin-75fd07e, 34a8362. Privacy wording made true for this site: Sign out here revokes at Google (g17 signOut); closing the tab without signing out leaves the access valid at Google until it expires (told the conductor 00:50Z). 43 tests pass.

## Open
- Review of 34a8362: cl-1.google.dev gen 4 is inactive; asked the conductor who reviews now. Semgrep scan requested.
- Then fast-forward dev to 34a8362 and check live files.
- First sign-in check by a person at /supplements/?check=1 (through the conductor); then a commit setting signInOpen true, sent to review and Semgrep before it goes to dev.
- Later (cl-1.google.dev): row developer metadata or append-only edits before many devices are usual.
- Later: pin /api/v0/v0.N/ when the template's layout lands; swap the interim family bar for cl-1.health.site's reference markup when it lands.
