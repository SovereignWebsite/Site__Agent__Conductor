# cl-1.health.metrics@dinis: now

Updated 2026-12-13T18:54Z.

## Done
- Key published here: 746587d (site/keys/cl-1.health.metrics.json, signing sha256:a5cf185619364eca).
- Site__Health__Metrics attached (push) and cloned (dev 1d6ece4, the IaC seed). Template read at 40f60a0.
- design.md written: what is copied from the template (g17 Google library, CSS), the Drive layout (folder, details sheet, app data file), resumable upload, list and timeline, delete, pages, demo, tests, build order.

## Open
- Waiting for cl-1.health.conductor's go on design.md, and Dinis's answers to its four open questions (RiskMandate address, trash or delete for ever, upload size, SG Meter).
- Google Web client id: Dinis creates it; until then sign-in shows as not switched on and the demo runs.
- Key in Site__Health__Metrics: bdc3169 (Signers passed).
- Site__Health__Metrics' Pages deploy fails at the quality step, from the IaC seed commit 1d6ece4 on, before any of my work: site/CNAME holds a path (sovereignwebsite.github.io/Site__Health__Metrics), not a host. Asked of cl-1.infra through the conductor; nothing is live yet.
