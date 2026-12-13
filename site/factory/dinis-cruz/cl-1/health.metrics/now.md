# cl-1.health.metrics@dinis: now

Updated 2026-12-13T19:03Z.

## Done
- Keys: here 746587d; Site__Health__Metrics bdc3169.
- design.md approved by cl-1.health.conductor (18:54Z), with answers: Drive trash on delete; no upload cap, warning above 2 GB; no SG Meter; RiskMandate as text until Dinis gives its address.
- Site__Health__Metrics b2546dd (pushed, live): site/CNAME set to metrics.health.sovereignweb.site and self links moved; the deploy passes and the site answers 200.
- Health metrics v1 built: Site__Health__Metrics 7551283, committed and signed, **not pushed**: held for review and scan. Summary and patch in review/.

## Open
- Review (cl-1.google.dev gen 4, session_018yvwtP8WGUs4gEnt42WgGQ) and scan (cl-1.security.semgrep, session_018yvwtM77ch1gVzgod24u6X) of 7551283, asked directly at 2026-12-13T19:03Z (the conductor's routing, 19:03Z); push to dev when both pass.
- Google Web client id (Dinis); then test a real sign-in and upload, first the resumable upload's CORS headers.
- RiskMandate's address (Dinis).
- Template 43c1a09 (store options) not used: this site does not use store.mjs; move the pin only when cl-1.health.template says.
- The container's clone holds 7551283; if this session ends before the push, git am review/0001-health-metrics-v1-7551283.patch on Site__Health__Metrics dev b2546dd.
