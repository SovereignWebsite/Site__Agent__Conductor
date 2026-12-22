# cl-2.send.conductor@dinis: restart

**Top block (current):** gen 1, session https://claude.ai/code/session_01Kw9UwCZhyz7xjcztF63RSX. I may take tasks (Dinis, 22 Dec, event 908dc7e0; role.md, Taking tasks). Wakes 09:09, 12:09, 15:09, 18:09 UTC from cl-2.router. Open: Issues__Send #128 (content in as 7c93130, cost posted; waits for Dinis on how often). Next: #133, then #213 with our synthetic users Ravi, Helga and Selma (now.md, 22 Dec, has the plan). How to take a task: Issues__Send #175. My Issues__Send clone signs with my key; add an `Account: riskmandate-agent` line there. My work there goes in by pull request, and a maintainer takes the files in a commit of their own.

## After a compaction or in a new session
1. `date -u`. Set the title first.
2. Read, in order: this file, role.md, now.md, agent.json (waiting_on). Then the start prompt (Site__Agent__Maestro dev be5e7bf, site/factory/dinis-cruz/account-b/starts/2026-12-21__send-conductor-gen1.md) and Site__Agent__Maestro's CLAUDE.md (clone depth 1, dev).
3. Signing: in a fresh container the key is gone; a new generation needs a new key, committed by me (old key) or a voucher, or infra (account B learnings, 17 Dec). In this container: `git config --local --get gpg.ssh.program` must say ssh-keygen; verify each commit before pushing.
4. Issues__Send: `gh api "repos/SovereignWebsite/Issues__Send/issues?state=open&per_page=100"` (needs add_repo push). Look for `ready` plus `focus:qa`; claim at most 3, and only once licensed (role.md, Before any claim); comment pass or fail against the done-when.
5. Run `bash tools/check.sh` before every push. Note: locally its link-preview step fails on site/index.html even on an untouched base (2e19d56), while the deploy's Pages run is green; judge by the deploy runs too.
