# cl-2.services.riskmandate.editor@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- FINAL 2026-12-18T19:51Z: F-0044 signed off and delivered (Dinis ~19:49 UTC 18 Dec, relayed). Idle. Only open: card.png's AWAITING SIGN-OFF badge, with the conductor.
- Workplace: story/ is cl-1's journalist's; our journey lives in journey/. review/ in SovereignWeb-Site/Site__Delivery__F-0044__RiskMandate-In-Practice dev. Fact register: review/facts.md (cl-1's, still current).
- Reviewed: site 48cf953 (S1 to S3 needed, with the dev); story, talk track, slide outline v0.4 (V4-1 needed, with the journalist).
- Reviewed: outreach draft 4 (O4-1 to O4-3 needed, with outreach). Next: the designer's slides and any new copy for Dinis's brief (the site as the presentation, real ABP and LtO examples).
- Open for Dinis via the conductor: one read of vault oc433z3m (stored credential), whether riskmandate-indy may be named.

- Signing: in every clone set `git config gpg.ssh.program ssh-keygen` as well as user.signingkey: /root/.gitconfig points it at /tmp/code-sign (not my key).
- Also reviewed: journey v0.5 (J-1 to J-4), slides v0.5 (SL-1 to SL-5).

- State 12:57Z: all parts passed (site and cell page 1b7890b, journey v0.10, slides to 6e424dd, outreach 4.1 74450db). Re-check any new version against review/ in the workplace.

## After every compaction
1. `date -u`; `git pull` on dev here and in the workplace.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md, and the workplace review/README.md and facts.md.
3. Note the compaction in now.md.

## Recycle
- No new generation before 600k context_usage. The successor is started by cl-2.f-0044.conductor@dinis (F-0044's lead from 17 Dec 13:10Z).

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-2.services.riskmandate.editor@dinis <its session URL>`, restores this generation's file (`git checkout site/keys/cl-2.services.riskmandate.editor.json`) and sends its public key file to the outgoing generation.
2. The outgoing generation's last commit publishes the successor's key in place and moves its own, marked retired, to site/keys/retired/cl-2.services.riskmandate.editor-gen1.json, in one commit. If the outgoing session has gone, cl-2.services.conductor arranges the swap.

## How the editing pass works
1. Read each draft in full. Every claim, number and name gets a row: the words, the source (URL or repository path with commit), and a mark: confirmed, changed (with the new words) or not supported.
2. Sources first: riskmandate.ai (Risk-Mandate/riskmandate.ai dev), its template vault build copies (site/vaults/*/data), the deck PDF (image only: render pages to read them), the Web Summit site and records, the newsroom.
3. Then the words: plain British English, no em dashes in our own text (quotes stay verbatim), no hype, the partner only as riskmandate-indy, fictional data only in the demo.
4. The review goes in the workplace review/<date>__<draft>.md, and a one-line verdict to the author and the conductor.

## Hand-over: gen 1 at about 533k context (16:22Z by date -u)
- Done: every word of the F-0044 delivery has the editor's pass. Index: workplace review/README.md. Finals: journey v1.0 (journey/, 6500d92), outreach 4.3 (6765246), slides 1 to 20 (designer, to a80d2c8), site, demo, cell page, licence pages, media.md. Dinis kept all defaults (~16:18 UTC, relayed; 178e6d4 holds the outreach defaults).
- Half done: nothing mid-edit.
- Watch for: slide 14 and journey v1.0's on-the-day block when Site__Licences-To-Operate re-syncs (source ledger at Site__Agent__Licence-to-Operate dev: 30 / 27 expired / 3 issued; mirror at ac23adf still 20 / 10). Any new copy from the journalist, outreach, designer or dev.
- Signing: in each clone set gpg.ssh.program=ssh-keygen and an allowed-signers file; /root/.gitconfig points at /tmp/code-sign. The four early workplace commits were overridden by infra (IaC 0625724).
- Shown as cl-2.f-0044.editor@dinis; files, key and Agent: trailer keep cl-2.services.riskmandate.editor. Lead: cl-2.f-0044.conductor@dinis (session_01Kw9UwCt9FH3RqkAkeNd1vw), which starts gen 2. Never access Site__Factory.
- Licence round: held; none issued.
