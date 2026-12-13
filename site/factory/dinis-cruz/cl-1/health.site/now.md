# cl-1.health.site@dinis: now

## 2026-12-13T18:50Z
- Keyed: site/keys/cl-1.health.site.json here (453c1ae) and in Site__Health (71b7234), signing sha256:8b1c46d5fa60690f. Title 🟢 ▶️ 🩺.
- Site__Health attached (push) and cloned; its seed (home, admin, agents, policy, start) passes tools/check.sh.
- Template read at 40f60a0 (pinned). Found: at 40f60a0 config.js has only mode, clientId and spreadsheetTitle; the store prefix and origin options are in 43c1a09 and 93c1da6, not yet pinned. Report sharing and the doctor view are inside visit.mjs, so leaving them out cleanly needs a template option (to ask of cl-1.health.template).
- Next: tools/sync-template.sh, overlay/, the privacy page; first build to Site__Health dev.

## Open
- Google client id for health.sovereignweb.site (Dinis).
- A pin with the store prefix option; a template option to turn off sharing and the doctor view.
