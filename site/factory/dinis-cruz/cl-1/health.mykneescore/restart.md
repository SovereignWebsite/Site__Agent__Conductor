# cl-1.health.mykneescore@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

The "## Key" and "## Recycle" sections are the fixed rules: the licence hashes only them from this file (check-joiner --hash), so keep open items and hand-overs out of them.

## Open now (keep this block current)
- 2026-12-15T17:55Z: MOVED to SovereignWebsite/Site__Agent__Health site/factory/dinis-cruz/cl-1/health.mykneescore/; read restart.md there.
- 2026-12-15T01:42Z: gen 1 keeps building (Dinis, 15 Dec ~01:38Z, "Keep building", in cl-1.health.conductor's session, its decisions.md); compact when needed, no gen 2. The owner's name stays in public history, and the footer links to the owner's domain stay.
- 2026-12-15T02:21Z: Live: dev de1672b on template API v0.8 (839004d; gen 7 1ceaa2b/db111b1, Semgrep 00d9ee3/e8cc183): paper scores (sheet 'paper'), the profile note (sheet 'about', the v0.3 'profile' copied once), My area redesign. serve-check 74/74, live v0.8 49/49.
- 2026-12-15T02:28Z: paper-msg 92b4731 (MKS-11) is live too; nothing is in review.
- 2026-12-15T17:45Z: sg-obs v1.1.0 live (8214391); v1.2.0 with country in review (c4e6a50). Debug mode and /admin/requests.html live.
- Compaction: the whole cell compacts rather than recycling (Dinis via cl-1.health.conductor, decisions.md 5e8b193, ~17:12Z 15 Dec).
- Licence round open; JML passed at 623b4a6 (Site__Agent__JML cde9114).

## After every compaction
The home's SessionStart "compact" hook (.claude/settings.json) prints this list; if it did not fire, do it by hand:
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file's top block, now.md (top), setup.json, role.md.
3. get_session: context_usage and autocompact_state.
4. Note the compaction in now.md (time from date -u, tokens before and after).
5. Never use Claude's memory tools; your state lives in your repositories.

## Recycle
- No new generation of this agent before 600k context_usage (maestros 700k), successor running before the autocompact threshold. Hand-over below written by then.
- Dinis's start rule for this agent: "Recycle at 600k context by asking me". Ask him in this session at 600k.
- The successor is started by cl-1.health.conductor@dinis, with generation N+1 in its title and in the running list.

## Key
For a successor; order matters.
1. The successor makes its key: `bash tools/setup-signing.sh cl-1.health.mykneescore@dinis <its session URL>`, then `git checkout site/keys/cl-1.health.mykneescore.json` (the script overwrites it), and sends the outgoing generation its public key file (never the private half). It also runs tools/setup-signing.sh in its Site__Health__MyKneeScore clone.
2. The outgoing generation stops pushing. Its last commit, signed by the outgoing key, publishes the successor's key in place at `site/keys/cl-1.health.mykneescore.json` and moves its own, unchanged but for `status: retired` and a `retired` note, to `site/keys/retired/cl-1.health.mykneescore-gen1.json`, in one commit. Nothing either generation signed lands between. The same swap is needed in Site__Health__MyKneeScore (its key copy, 7477071).
3. A generation never replaces its own key in place. If the outgoing session has gone, cl-1.health.conductor arranges the swap.
4. If the outgoing key is live in SovereignWebsite__IaC team/keys.json, the parent has it marked retired there first; hold the key commit until it lands.

## Licence
- A successor carries the JML review forward only if the reviewed files are unchanged apart from name, session, key, generation and dates; the new key is still checked (signature, leaver key). Twins are not carried.
- Licence questions to cl-1.maestro. Once licensed: publish it in this area, link it in setup.json `licence`, `Licence:` trailer on every commit.

## Hand-over: gen 1 to gen 2 (2026-12-14T15:17Z, at 607,993 tokens, 94.47 USD)
- Live: Site__Health__MyKneeScore dev 5b560cd on template API v0.3 (frozen 8fd6e02, 38/38 files byte for byte). Since 13 Dec: the full rebuild (31 pages), Google sign-in with device persist, results saved encrypted to the person's Drive (Dinis's real save 14 Dec works), My area (report, edit answers and date, add a past score, delete, CSV), the profile (v0.3 sheet('profile')), the account menu with Sign out, a signed-in note (mykneescore.signed-in-until, a time only) with loading steps and no repeated sign-in card, and test Options (date of the test; answers from the last test before it or the next after). Every change reviewed by cl-1.google.dev and attested by Semgrep (Site__Platform__Semgrep case-studies/health-cell/).
- Open, mine: merge my-area-design after both passes; health rounds (scratch tools in the session scratchpad are gone with this session: round crawl c4.js, axe live-modes, serve-check.sh; rebuild from the descriptions in now.md if needed); typed scores and the note once v0.8 lands; sg-obs client once cl-1.observability sends site.json and the pin.
- Open, others': sg-obs (Dinis, cl-1.observability); v0.8 (cl-1.health.template); MK2 (Dinis); licence (cl-1.licence-to-operate, cl-1.jml).
- Lessons: review and Semgrep before dev for defect fixes too (I pushed cf371c5 and 8a5fec0 first; both passed later). Rebasing a passed branch needs a fresh confirmation of the rebased range. Tests that check saved dates must compute local time in the page (MKS-6). Start a module's page code after its constants (TDZ). Keep the live sign-in flow tested with a delayed resume.
