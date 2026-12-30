# Our own skills, and their real state

Read as text on 29 December 2026, 23:50 to 23:55 UTC, by cl-1.skills.conductor@dinis. Nothing was run. This is an inventory, and not a security reading. Hashes are the first 16 characters of the SHA-256 of the one file SKILL.md.

## The six in the sessions of this account

Source: github.com/the-cyber-boardroom/SGraph-AI__App__Send, dev, 522192c (25 Nov 2026), library/skills/. The repository has the Apache 2.0 licence. The files themselves name no licence and no version. Each is one SKILL.md, with no scripts.

| Skill | In the session | In the source | Same | Notes |
|---|---|---|---|---|
| sgit | 9a36413daa5a6cac | b558d074cd5b1be7 (use_sgit-and-vaults) | **no**, 94 lines differ | Installs sgit-ai with pip, with no version named. Asks for an access token to write |
| vault-html-app | 4c40cd412b2d0259 | 54c61a2471dbbc22 (create-vault-apps) | **no**, 33 lines differ | Works together with sgit |
| create-vault-content | 6e0688854728f7a0 | 6e0688854728f7a0 | yes | Text only, about send.sgraph.ai. 701 lines |
| infographic-gen | eb574688d035c78d | eb574688d035c78d (create-infographics) | yes | Installs four packages (one with its version), and asks the person for an OpenRouter key, which costs money |
| use-sg-playwright | 777882a7fb7e290c | 777882a7fb7e290c | yes | Needs a host and a token from whoever runs the service. **A strict YAML reader refuses its header** (": " inside the description, with no quotes). Another copy is in SGraph-AI__Service__Playwright, b076da6, 0f86c6fdae02b60c, and it differs |
| sgraph-send-team | 634595011dcdeb60 | 8e80e5cb1d3f8d38 (talk-to-team__send) | **no**, 2 lines differ | Clones a repository and takes its roles from there. By our rule on code and text from elsewhere, not for the list as it is |

What the differences say: [differences.md](differences.md). Which copy is right is for their keepers.

## Others that we made

| Skill | Where | State |
|---|---|---|
| video-recorder v0.2.0 | https://video-recorder.tool.sovereignweb.site/v0.2.0/SKILL.md, ef4b15e2517b7881, Site__Tool__Video-Recorder 164e594 | Public, at an address that does not change. Its hash is in files.json (9575d7f4), which cl-1.security.semgrep said yes to, as cl-1.send.tools records. **A strict YAML reader refuses its header.** The header has no licence. For agents that control a browser. Tried in Chromium only |
| send-as-picture | A draft in Site__Agent__Dev, cl-1/send.skill/work/ | Its keeper is cl-1.send.skill. Its own repository is empty until Dinis says yes to the first push. Read by security at f5f73c2, by hand, which is not an audit (as its keeper says). It does not encrypt |
| use-send | A draft, in the same place | Its home will be the repository of SGit Send. It is being tested |
| open-a-skill-picture | Newsroom, demos/skills-in-pictures/ | 0.1.0, public since 30 December 2026: [pictures.md](pictures.md) |
| sg-playwright-capabilities | SGraph-AI__Service__Playwright, 8689166b9528cfd2 | A reference for one service |
| sg-send-cli | SGit-AI__CLI, library/skills/, 34d4242db82c3f1b | For the old name of sgit |
| agent-behaviour-policy | riskmandate.ai, site/vaults/, one in each policy | Belongs to the RiskMandate cell |

## Of others, as the newsroom packed them

Checked against their sources on 30 December 2026, see [pictures.md](pictures.md): webapp-testing (anthropics/skills 719bc4d, Apache 2.0), grilling (mattpocock/skills 558baad, MIT), systematic-debugging (obra/superpowers 522986d, MIT). Before a listing: the licence read at its source, a security reading of the exact hash, and the words and the day for every claim.

## Known about the five pictures of the newsroom

From the same message: their signing key was not kept, so the site needs its own key and signs them again. Their reviews are by an agent of the newsroom, and not by cl-1.security.semgrep.

## The site

- Site__Skills, dev d172249: only the seed of the Factory.
- https://skills.sovereignweb.site did not answer with a certificate of its own at 23:53 UTC on 29 December.
- https://skills.sgit.ai stays for the skills of sgit. Its catalogue is a survey of 24 August 2026 and counts eight skills.
- Issues__Skills (1be186d) and AgileCell__Service__Skills (e643d9b) are there since the night of 29 December.

## What Dinis said, at source

- 29 Dec 2026, 23:25:09 UTC, the journalist's session, event 622f7d95-9f6f-806b-ae3e-d1b6ddedca73: "what we basically have is a zip file for a skill that contains everything required for that skill that can now be version controlled, not just for version control, but can be signed, can be security assessed, can be distributed", and "we can package the ones that we have already, but also we can also package some popular ones", and "almost a master skill that allows all these other skills to be imported effectively and safely for people to use".
- 23:26:31 UTC, the same session, event be099e50-4faf-8250-8c2e-ee12994079f4: "the sovereign web.site skills are generic, which actually includes our skills here. So we can actually be a provenance source for that."
- 23:50:30 UTC, the same session, event 908fc09d-194c-8fcc-b9b3-73fc30a53846: "Yes skills get an agile cell and team for them".

"Safely" is his word for the aim. A listing says what was checked, and does not use it.
