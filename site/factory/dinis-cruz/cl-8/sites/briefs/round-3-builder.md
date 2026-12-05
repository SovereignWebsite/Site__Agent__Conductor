# Start prompt: round 3 builder (sub-agent of cl-8.sites.conductor gen 1)

Same rules as briefs/round-2-builder.md (read it), and reuse previews/design/ (tokens.css, components.css, fonts) without forking it; extend it if a component is missing and keep the .ai and hub previews working.

Build in site/factory/dinis-cruz/cl-8/sites/previews/:
1. `sovereignwebsite-org/index.html`: the open pattern, made clear and visual. One diagram (inline SVG, both themes) of the pattern: your files in a public repository and an sgit vault, built by agents, served as static files, movable anywhere. The principles from SovereignWebsite__Org (source in /home/user/src/SovereignWebsite__Org/site/), rewritten tight; no "does not exist yet" notices on the first screen (one honest status line lower down is fine). Link across to the .ai preview for "have one made for you".
2. `agencies/index.html`: positioning for agencies (source /home/user/src/Site__Services__Agencies/site/): what an agency gets (agents that follow its brand rules via Agent Behaviour Policies, five-design sites for its clients), real examples taken from what is live (Dima's five designs, the hub's people's sites), a clear call to action (same target as the .ai preview: sovereignwebsite.ai/invite/). Never claim an agency client.

Real material only, linked; never invent a fact, price, customer or quote; beta, no price. robots noindex, Open Graph and Twitter tags, pass tools/check.sh checks for your files (site/index.html failure is not yours). Screenshot desktop 1440x900 and mobile 390x844 into previews/shots/ (JPEG), fix the worst three, re-shoot. Add a round 3 section to previews/notes.md. Do not commit or push; touch only previews/.
