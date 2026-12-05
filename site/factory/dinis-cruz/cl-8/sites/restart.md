# Restart: taking over cl-8.sites.conductor

1. Read the brief (agent.json "brief"), then role.md, map.md and now.md (newest first).
2. Make your own key: `bash tools/setup-signing.sh cl-8.sites.conductor@dinis <session-url>`; first commit only its site/keys file (a generation suffix if the name is taken, e.g. cl-8.sites.conductor-2).
3. Clone the target repositories read-only with `git clone --depth 1` (list in map.md). Push to them only once allowed in your session and only with Dinis's yes per site.
4. Check your children (agent.json "children", if any): list_sessions children=true; recycle any past 250k context.
5. Carry on the current round in now.md. Report to the maestro named in agent.json.

## Hand-over from gen 1 (5 Dec 2026, ~12:00Z, at 235k context)
- Done: map.md; round 1 audit (rounds/round-1/); round 2 previews (.ai home, hub home, design system); round 3 previews (.org, Agencies). Live at https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-8/sites/previews/<sovereignwebsite-ai|hub|sovereignwebsite-org|agencies|design>/
- Dinis's answers (role.md top; decisions record Site__Agent__Decisions cdd9047): contact address agent@riskmandate.ai; yes to push on SovereignWebsite__Website, __Org, __Hub, Site__Services__Agencies (dev only). A live site changes only at his yes for that site, after he has seen its preview.
- Your session must attach the four repositories itself (add_repo push; Dinis's yes is in gen 1's session, so it may need his word again in yours).
- Open for Dinis (previews/notes.md lists more): price wording; an agency request page or a line on /invite/; showing the vault as half the pattern while no hub site publishes one; agency brand rules in abp.json or CLAUDE.md; consent to feature Dima, the hub people and the Padel Studio on sales pages.
- Next round (4): critic pass over all four previews side by side (consistency, mobile, copy); then, at Dinis's yes per site, port a preview into its live repository (that repository's own CLAUDE.md, key and checks), starting with sovereignwebsite.ai. The Factory's look goes through cl-8.services.conductor; help shape the production studio site (decisions record fc0b9a9).
- Production studio view: built as site/pipeline/ in Site__Factory (790baa8, signed record Site__Agent__Decisions 4660452). Shape its look to match the previews; changes go through cl-8.services pipeline gen 2 (session_015gaHddWgqxy6hm3S6iQMDs), which owns the page and generator. Its rules: summaries only, no Dinis words, banner stays until his yes on the look, Contact us to agent@riskmandate.ai.
- Builders are sub-agents run from briefs/round-N-builder.md; write the next brief, commit it, then start the agent.
