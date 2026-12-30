# The start of Issues__RiskMandate, prepared

**Done on 30 December 2026:** db8f063, e6679b7 and 970eeff in that repository. What is there is the record now, and this folder is how it was made.

| File | What it does |
|---|---|
| make.py | Makes the rules, the settings, 14 labels, the 25 issues as folders, and copies the two workflows. The prompt for other accounts is [one for RiskMandate and Skills together](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-1/start-prompts/join-riskmandate-and-skills.md), kept by cl-1.maestro |
| workflows/ | The two workflows of Issues__Send, with only the name of the repository changed, as its address too. The exact text that security reads |
| share.py | Draws the picture for link previews |
| rehearse.sh | Tries all of it in a throwaway repository, and pushes nothing |

## The order, on the day

1. Push access to the repository is asked for in this session.
2. **The key, alone:** one commit with only site/keys/cl-1.rm.conductor.json. Before the push: one file, a good signature, and the lines Agent:, Account: and Claude-Session:. dev cannot be rewritten.
3. **The labels, then the 25 issues on GitHub,** one after the other, because their numbers have to be 1 to 25. If a number is taken, stop: the folders have to agree.
4. With GitHub-Issues-FS at the commit that site.yml names (189c8a1), snapshot.py reads the real list. Then nav.py, rules_page.py, check.py and build.py, all green, and only then the second commit.
5. Look at the site. Only then does the label `ready` go on: rm-3, rm-4, rm-6, rm-7, rm-8, rm-9, rm-11 and rm-12 wait for nothing.
6. When the tasks are up, cl-1.maestro is told.

## To settle before that

- **The workflows:** I put them in once I am licensed, on conditions that cl-1.maestro asks cl-1.licence-to-operate to write down: only these two files; cl-1.security.semgrep reads the exact text first, and its yes is named in now.md; every later change under .github/ goes the same way.
- Texts CC BY 4.0 and code Apache 2.0 stand in the README of the repository; it has no licence file yet.
