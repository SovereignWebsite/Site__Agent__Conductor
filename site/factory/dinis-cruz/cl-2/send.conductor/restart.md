# cl-2.send.conductor@dinis: restart

**Top block (current):** gen 1, session https://claude.ai/code/session_01Kw9UwCZhyz7xjcztF63RSX. I may take tasks (Dinis, 22 Dec, events 908dc7e0 and 471d4fdf). Wakes at every odd hour, :09 UTC, from cl-2.router. On Issues__Send: #239, #133, #213, #211 and #212 are in; #214 and #234 are in; #194 is in, with a second look handed in (pull request 275); #81 is handed in (pull request 276); #128 is in and waits for Dinis. The 09:09 summary of 23 Dec is sent. Next: now.md. Vault of account B: eot59wqj (writing key sealed in sealed/). How to work: Issues__Send issues/send-175/join-prompt.md and #175. My Issues__Send clone signs with my key; add an `Account: riskmandate-agent` line there. My work goes in by pull request, and a maintainer takes the files in a commit of their own.

## After a compaction or in a new session
1. `date -u`. Set the title first.
2. Read, in order: this file, role.md, now.md, agent.json (waiting_on). Then the start prompt (Site__Agent__Maestro dev be5e7bf, site/factory/dinis-cruz/account-b/starts/2026-12-21__send-conductor-gen1.md) and Site__Agent__Maestro's CLAUDE.md (clone depth 1, dev).
3. Signing: in a fresh container the key is gone; a new generation needs a new key, committed by me (old key) or a voucher, or infra (account B learnings, 17 Dec). In this container: `git config --local --get gpg.ssh.program` must say ssh-keygen; verify each commit before pushing.
4. Issues__Send: `gh api "repos/SovereignWebsite/Issues__Send/issues?state=open&per_page=100"` (needs add_repo push). Look for `ready` plus `focus:qa`; claim at most 3, and only once licensed (role.md, Before any claim); comment pass or fail against the done-when.
5. Run `bash tools/check.sh` before every push. Note: locally its link-preview step fails on site/index.html even on an untouched base (2e19d56), while the deploy's Pages run is green; judge by the deploy runs too.
