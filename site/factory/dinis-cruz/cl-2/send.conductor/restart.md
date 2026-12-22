# cl-2.send.conductor@dinis: restart

**Top block (current):** gen 1, session https://claude.ai/code/session_01Kw9UwCZhyz7xjcztF63RSX. Set up 21 Dec 2026. Waiting: cell.json seat (cl-8 via b.maestro; already in cl-3's plan), licence (held; **no claim and no write on Issues__Send before it**, plan section 4a item 10). Wake every 4 hours via cl-2.router. No issue taken. Ready QA issues: #128 (planned first), #133, #194 (#138 was taken by cl-1); how to take one: Issues__Send #175.

## After a compaction or in a new session
1. `date -u`. Set the title first.
2. Read, in order: this file, role.md, now.md, agent.json (waiting_on). Then the start prompt (Site__Agent__Maestro dev be5e7bf, site/factory/dinis-cruz/account-b/starts/2026-12-21__send-conductor-gen1.md) and Site__Agent__Maestro's CLAUDE.md (clone depth 1, dev).
3. Signing: in a fresh container the key is gone; a new generation needs a new key, committed by me (old key) or a voucher, or infra (account B learnings, 17 Dec). In this container: `git config --local --get gpg.ssh.program` must say ssh-keygen; verify each commit before pushing.
4. Issues__Send: `gh api "repos/SovereignWebsite/Issues__Send/issues?state=open&per_page=100"` (needs add_repo push). Look for `ready` plus `focus:qa`; claim at most 3, and only once licensed (role.md, Before any claim); comment pass or fail against the done-when.
5. Run `bash tools/check.sh` before every push. Note: locally its link-preview step fails on site/index.html even on an untouched base (2e19d56), while the deploy's Pages run is green; judge by the deploy runs too.
