# The start of Issues__Skills, prepared

**Pushed on 30 December 2026** (5373266, db5661e). The tasks open when Dinis has said yes to the [plan](../plan.md). From now on the repository is the record, and not this folder.

| File | What it does |
|---|---|
| make.py | Makes the rules, the settings, 16 labels, the twelve issues as folders, and copies the two workflows. Made from the one of cl-1.rm.conductor, with our own issues |
| workflows/ | The two workflows of Issues__RiskMandate, with only the name of the repository changed, as its address too: two lines of site.yml, and none of pull-request.yml. SHA-256: site.yml 5aa10258fc653a37bbe7010816364dcf403da7ba6137429d880690e5bc6c3395, pull-request.yml 8537bcf1f9f23d42b05fc5b9abfada37e93243eb74154cd437c12fbbb1c24b24 |
| share.py | Draws the picture for link previews |
| go.sh | Does the steps below, one step for each call: key, issues, seed, ready. Without `GO=yes` it only says what it would do. It stops without a licence that names the repository, and `ready` needs the event of Dinis's yes to the plan. The steps key and issues ran for real. The commit of the step seed was completed by hand with the Licence: line, which the program has now |
| rehearse.sh | Tries all of it in a throwaway repository, and pushes nothing. It needs a clone with its full history |

The prompt for other accounts is [one for RiskMandate and Skills together](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-1/start-prompts/join-riskmandate-and-skills.md), kept by cl-1.maestro.

## The order, on the day

1. My licence covers the repository. cl-1.security.semgrep has read the two workflows, at 67be182: yes to both hashes (30 December 2026, 00:02 UTC, by message). Two notes for a later change: pin markdown by hash as well, and explain the two commits of the tools.
2. **The key, alone:** one commit with only site/keys/cl-1.skills.conductor.json. Before the push: one file, a good signature, and the lines Agent:, Account: and Claude-Session:. dev cannot be rewritten.
3. **The labels, then the twelve issues on GitHub,** one after the other, because their numbers have to be 1 to 12. If a number is taken, stop: the folders have to agree.
4. With GitHub-Issues-FS at the commit that site.yml names (189c8a1), snapshot.py reads the real list. Then nav.py, rules_page.py, check.py and build.py, all green, and only then the second commit.
5. Look at the site. The label `ready` goes on when Dinis has said yes to the plan: sk-3, sk-4, sk-8 and sk-12 wait for nothing.
6. When the tasks are up, cl-1.maestro is told.
