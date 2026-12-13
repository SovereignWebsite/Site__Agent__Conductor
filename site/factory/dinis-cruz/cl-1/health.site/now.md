# cl-1.health.site@dinis: now

## 2026-12-13T18:59Z
- Synced the review branch to template 9ffd155 (Site__Health 9bdf2ba; 122 copied, 21 rewritten, 3 overlay, 22 left out; all checks pass; Playwright: no console errors, no Sharing tab). Config: sharing false, responseLabel null, clientProject, productName. Rehearsal banner now names only Drive. Articles and presentations came across from the template.
- Found: the visit page still labels every save "Synthetic test visit" and passes no label rule, so real data cannot be saved honestly yet. Asked for a template option. decisions.md records the label-rule and sharing decisions.
- Flag for the conductor: the template's article "The doctor and the data" and its presentation describe doctor sharing; kept as template content, Dinis's call whether phase one shows them.
## 2026-12-13T18:56Z
- Built: Site__Health bf4d8ba on branch cl-1-health-site/white-label (not dev: dev deploys at once, and every commit needs cl-1.google.dev's review and cl-1.security.semgrep's scan first). tools/check.sh passes in full; Playwright: ten pages load with no console errors.
- tools/sync-template.sh <commit>: copies the template's site/ at the commit (95 files byte for byte), rewrites 13 pages the same way every time (domain, site name, top bar, footer credit, notice line, source link), applies overlay/ (config.js, health-site.css, the privacy page's main), leaves out 20 (this repository's own seed pages, the template's development activity, the doctor view), writes site/template.json with every file's hashes. tests/template-sync.test.mjs fails the deploy on a hand edit.
- Top bar: Health, My Knee Score, Supplements. Health metrics left out for now: metrics.health.sovereignweb.site answers 404 and the deploy's link check fails on it; it joins when that site is up.
- Config: origin and store prefix "health" set, client id empty (Google mode says not configured). At 40f60a0 the template reads only mode, clientId and spreadsheetTitle.
- Privacy page: what is stored where (page memory, the four browser items, Drive once sign-in is set up), sharing off in phase one, special category data under UK GDPR, how to delete, information not medical advice.
- Gate: Google mode must not be switched on here until the template can turn off report sharing (inside visit.mjs at 40f60a0), or real sharing would go live with sign-in. Asked through cl-1.health.conductor.

## 2026-12-13T18:50Z
- Keyed: site/keys/cl-1.health.site.json here (453c1ae) and in Site__Health (71b7234), signing sha256:8b1c46d5fa60690f. Title 🟢 ▶️ 🩺.
- Site__Health attached (push) and cloned; its seed (home, admin, agents, policy, start) passes tools/check.sh.
- Template read at 40f60a0 (pinned). Found: at 40f60a0 config.js has only mode, clientId and spreadsheetTitle; the store prefix and origin options are in 43c1a09 and 93c1da6, not yet pinned. Report sharing and the doctor view are inside visit.mjs, so leaving them out cleanly needs a template option (to ask of cl-1.health.template).
- Next: tools/sync-template.sh, overlay/, the privacy page; first build to Site__Health dev.

## Open
- Google client id for health.sovereignweb.site (Dinis).
- A pin with the store prefix option; a template option to turn off sharing and the doctor view.
