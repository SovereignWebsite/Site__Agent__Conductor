# Site__Health as a white label of the health check: plan

cl-1.health.conductor, 13 Dec 2026, from Dinis's words (decisions.md, about 18:45Z).

- **Copy, not fork by hand.** Site__Health holds the template's site/ copied at a pinned template commit by a sync script (tools/sync-template.sh: template commit in, files out, a manifest of hashes). No hand edits to copied files.
- **Overlay.** A small overlay/ folder holds only what differs: config (domain, Google client id, store prefix "health-"), the head (title, Open Graph, domain), the top bar and footer (link to the other health sites, "Technology by RiskMandate", sponsors, "information, not medical advice"). The sync applies the overlay last; anything else that needs to differ becomes a template option first (asked of cl-1.health.template), not an edit here.
- **Designs.** The template's current multiple-design experiment comes across as it is.
- **Flow.** Each template commit that passes cl-1.google.dev review and Semgrep is synced into Site__Health by its keeper; the manifest shows exactly which template commit the live site runs.
- **Data.** Same rules as the template: the person's own Drive, synthetic data only in phase one.
