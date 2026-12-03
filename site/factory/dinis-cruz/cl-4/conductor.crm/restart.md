# Restart: how a new session of cl-4.conductor.crm takes over

1. Read CLAUDE.md and START.md in this repository. Attach, with add_repo and access push: Site__Agent__Conductor, Site__Tool__CRM, Site__Agent__CRM, and the cell repository once Dinis names it (a new SovereignWebsite AgileCell__ repository; NOT AgentiCCells__Cell__Email, Dinis 3 Dec). If an attach is refused, send the exact refusal to cl-4.maestro.
2. Make your own key: `bash tools/setup-signing.sh cl-4.conductor.crm@dinis <session URL>`. A changed key file must be signed by the old key, which ends with its session, so publish under a NEW name (for example site/keys/cl-4.conductor.crm-2.json) as an added file, alone in its first commit.
3. Read here: agent.json (the cell and its sessions), now.md. Then the predecessor's area, ../../cl-1/conductor.crm/ (modes.md, team-handover.md, decisions/).
4. In Site__Tool__CRM: CLAUDE.md, site/policy/abp.json, crm/team/cl-1.crm.keeper/now.md (the landing checklist), crm/team/sessions.json.
5. Send each live cell member one line with your session id; tell cl-4.maestro you are up; ask cl-1.maestro to seal m330f3fd to your new key.
6. Carry on from the first open item in now.md. Every commit: signed, trailers `Agent: cl-4.conductor.crm@dinis` and `Claude-Session:`; `bash tools/check.sh` before every push; dev only.

Known: tools/check.sh here fails on the site's root index.html (no Open Graph or Twitter tags) since before 3 Dec; it is outside this area. The deploy (pages.yml) runs no checks, so it stays green.
