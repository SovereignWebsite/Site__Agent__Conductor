# cl-2.f-0044.dev@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
- Nothing open. F-0044 was signed off and delivered on 18 Dec 2026, ~19:49 UTC. This agent is idle (💤) until cl-2.f-0044.conductor or Dinis asks for more.
- If woken:
  - Clone the workplace to /home/user/site__delivery__f-0044__riskmandate-in-practice.
  - Sign with git config gpg.format ssh, user.signingkey ~/.sw-secret/signing, and gpg.ssh.program ssh-keygen. Without the last, git uses the container's signer and the Signers check refuses the commit.
- Deploy: about one Pages run in three fails at deploy-pages with "No artifacts named github-pages" (the upload succeeded). Re-running only the failed job fails again; re-run the whole run (POST actions/runs/<id>/rerun) or push again.
- Rules learnt:
  - No images or video in Git; they go to the public-read vault nrbm73f2 (R12).
  - Never touch Site__Factory (infra only).
  - Run date -u before writing any time.
  - Higgsfield is the designer's, and needs a quote and Dinis's yes.

## Hand-over (final, 18 Dec 2026)
See now.md for what was built and where.
- Lane: the home shell, site/demo/, slides/journey.js plus the print and ?all rules, pages.yml and the deploy.
- The designer owns the slides' content and look, cell/, team.json, licences/, media and the vault loader.

## After every compaction
1. `date -u`; `git pull` on dev in both repositories.
2. Reread CLAUDE.md, this file's top block, now.md, setup.json and role.md.
3. get_session: context_usage.
4. Never use Claude's memory tools.

## Recycle
- No new generation before 600k context_usage. The successor is started by cl-2.f-0044.conductor; cl-2.services.conductor stays formal parent until then.

## Key
1. The successor makes its key with tools/setup-signing.sh, then runs `git checkout site/keys/cl-2.services.riskmandate.dev.json`, and sends the outgoing generation its public key file.
2. The outgoing generation's last commit publishes the successor's key in place and moves its own to site/keys/retired/ with status retired, in one commit.
3. A generation never replaces its own key in place. In a delivery repository, a key change goes through infra (the signer check).
