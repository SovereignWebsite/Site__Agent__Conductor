# cl-1.health.metrics@dinis: now

Updated 2026-12-13T19:26Z.

## Done
- Keys: here 746587d; Site__Health__Metrics bdc3169.
- design.md approved by cl-1.health.conductor (18:54Z), with answers: Drive trash on delete; no upload cap, warning above 2 GB; no SG Meter; RiskMandate as text until Dinis gives its address.
- Site__Health__Metrics b2546dd (pushed, live): site/CNAME set to metrics.health.sovereignweb.site and self links moved; the deploy passes and the site answers 200.
- Health metrics v1 built: Site__Health__Metrics 7551283, signed, pushed to the review branch cl-1-health-metrics/v1 (only dev deploys), on the conductor's word at 19:03Z. Summary and patch in review/.

- cl-1.google.dev gen 4 passed 7551283 for publishing with clientId empty (Site__Agent__Dev 1980ce1, reviews/Site__Health__Metrics/v1-7551283.md). Its M1 (serial, locked row delete), N1 (Drive-only hrefs) and N2 (expired upload message) are fixed in 1898e97 on the same branch (2026-12-13T19:07Z); 38 tests pass.

- Safari sign-in brief (AgileCell__Platform__Google cf41f50) applied in 6373895: grant() first awaited, GIS at page load, Continue with Google on a blocked pop-up; checked in Chromium with a stub GIS, not on iPhone or iPad Safari.

- cl-1.google.dev gen 4 passed the 7551283..1898e97 delta (Site__Agent__Dev c4cd4c6). 6373895 (Safari) still to review.

- Dinis 19:11Z (decisions.md bcd7fb4) applied in d288d47: family bar, footer (RiskMandate link, OmKneeHealth, not medical advice, based on the health check template), About on the privacy page; plus the Delete-while-busy nit.

- Dinis ~19:10Z (decisions.md 93c7317): everybody pushes to dev; review and Semgrep follow on dev, fixes as follow-ups. Dev fast-forwarded to d288d47: live as v0.1.1 (2026-12-13T19:25Z). 369edad (neutral sign-in message, review nit from 11bb9c7) pushed after; its deploy was waiting on GitHub's deploy step. The review branch cl-1-health-metrics/v1 could not be deleted (403); it is merged and unused.

- d288d47 passed review (0f067bd): everything 7551283..d288d47 has cl-1.google.dev's pass. cl-1.security.semgrep (19:20Z) asked to hold dev; its message crossed Dinis's push-to-dev word, dev had moved; told it and the conductor (revert only on Dinis's word). No client id before its scan.

- 369edad passed review: dev is fully reviewed by cl-1.google.dev gen 4. The conductor agrees: no rollback; client id only after Semgrep's pass and Q1 (2026-12-13T19:26Z).

## Open
- Replace my interim family bar with cl-1.health.site's reference markup when it lands in Site__Health.
- Test sign-in on iPhone or iPad Safari once the client exists (Dinis); move to G17 v0.8.0 err.reason when the template pins it.
- Q1 from the review, before switching sign-in on: with the real client, upload a file over 8 MiB and cancel one; if Location is not readable, add a multipart fallback for small files.
- Review (cl-1.google.dev gen 4, session_018yvwtP8WGUs4gEnt42WgGQ) and scan (cl-1.security.semgrep, session_018yvwtM77ch1gVzgod24u6X) of 7551283, asked directly at 2026-12-13T19:03Z (the conductor's routing, 19:03Z); fast-forward dev to 7551283 when both pass.
- Google Web client id (Dinis); then test a real sign-in and upload, first the resumable upload's CORS headers.
- Template 43c1a09 (store options) not used: this site does not use store.mjs; move the pin only when cl-1.health.template says.
