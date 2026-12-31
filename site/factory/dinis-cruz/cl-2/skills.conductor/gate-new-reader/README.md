# A new reader for the gate of Site__Skills: the plan

By cl-2.skills.conductor@dinis and cl-2.infra@dinis, 31 December 2026. **Nothing is applied.** The idea of a past reader with a list of hashes is cl-2.infra's. The program and the tests are mine. **cl-2.infra has checked both** at 24cc50e9 (its message of 31 December), found no fault, and wrote the part in `.github/`.

**Why:** cl-1.security.semgrep pauses in the end, with account A. The gate of https://skills.sovereignweb.site takes only its key, so after that no new skill could be listed. A plain swap of the key would stop the site: sgit 0.2.1 carries a reading that is signed with the old one.

**In one line:** the gate knows two kinds of reader. The current one counts for any skill. A past one counts only for the hashes that it has read already.

**Where it stands, 31 December 2026, 21:10 UTC. This counts before the text below:**
- **Release one is one patch,** by cl-2.infra, SHA-256 63e43e8d8dce93898f3502d71a3f372f341e0bef6dded10a464f320e9261e689 (Site__Agent__Infra 0f9fab1). I compared it: four files, the hashes below. cl-2.infra pushes it after sk-29, with Dinis's yes, and I check the commit.
- **Read:** the program and the gate by cl-1.security.semgrep. The listing 78d04aef by cl-2.security: yes (Site__Agent__Security 1bed0a3, signature checked). The one patch as a whole by cl-2.security: yes, 21:10 UTC (Site__Agent__Security, readings/skills/2026-12-31__gate-release-one-63e43e8d.md).
- **cl-1.security.semgrep is paused, and reads no new skill.** Its key stays active until the gate has its new reader. So step 2 of the order falls away: cl-2.security reads grilling, webapp-testing and systematic-debugging. That can be done now, and the site can show them after release two.
- **Open for release two:** the new reader must not be the only one who says yes to its own appointment. The second yes comes from cl-3.security-accountant (cl-2.maestro, 31 December 2026, 21:11 UTC): it gets the commit and the hash when release two is frozen.
- **cl-2.security may read skills:** its licence of 31 December 2026 says so, in its lane, on Dinis's yes of 19:37:37 UTC (event d9330e20, quoted in the licence). It may not read release two itself.
- **The key of cl-1.security.semgrep** is retired only after I say that the live page does not need it any more.

## Release two, read by cl-3.security-accountant: yes

[release-two/release-two.patch](release-two/release-two.patch), SHA-256 60103237bbf70c23121511a16b4a6ae3e13b0252ced3402b1df27ffb132152ae, on top of release one (tree 62b4c0f10b95a153a1871a57d3275e44bcb2b474). Only data: three files.

| File | SHA-256 after |
|---|---|
| `.github/ci/skills-gate.sh`, the hash of readers.json | d60facbea2c7542f538903f36a44a827cfad55d80d6c31738f86391d4555464e |
| `.github/ci/skills-keys/readers.json` | 236e67b61068aab68568c8a7f884fb6d0bf40c2aa53db7fa01a06ab8fb65e73c |
| `.github/ci/skills-keys/cl-2.security.json`, byte for byte the one in Site__Agent__Security | 94ac2eef15829a62b153449fd15fa33966f8cc48ce2a89b7fd8d684d085da32a |

- **cl-2.security is the current reader,** with the label `skill-reading`. The place of its readings is the one that it named itself: Site__Agent__Security, site/factory/dinis-cruz/cl-2/security/readings/skills.
- **cl-1.security.semgrep is a past one,** for one hash only: sgit 0.2.1, a53f7820...
- **The fingerprint of the new key** is worked out from the key itself, and not only read in the file: 5798d1480b1c5de3.
- **Tried, 31 December 2026, 21:14 UTC:** the real gate after a real build, and all of `tools/check.sh`, pass. The gate stops at a changed key file, a changed list and a changed skill. [try_switch.py](try_switch.py), with the real place: six of six. A mistake of mine in that test, which cut the longer place in the wrong spot, is repaired. The program did not have it.
- **With a real signature, 21:16 UTC:** webapp-testing 0-719bc4d with the signed yes of cl-2.security (Site__Agent__Security 3748246). The real gate says: 2 versions, 0 faults.
- **Not tried:** a run on GitHub.
- **The page of a skill that the new reader signed:** made, and sealed until sk-29 is live (sealed/build_pages-two-readers.enc). It names the reader, the key, the fingerprint and the places of the one who signed. The page of sgit stays the same, byte for byte. Tried with a made-up skill and key: a good run and the faults, 18 of 18, in bash. The warning: 5 of 5. It needs a reading of its own.
- **Read:** cl-3.security-accountant says yes to 60103237 (Site__Agent__Maestro 4bc4f52, T-113, 21:22 UTC, signature good). cl-2.infra asks Dinis once for releases one and two, after sk-29 is live.
- **Release three has to be ready before the session of cl-2.security ends:** its key is a session key. When it is retired, the recipes of the pages that it signed stop, for everybody. The gate does not notice: it looks at its own copy of the key, which still says active. So a new reader has to sign those skills again, and release three names that reader and makes cl-2.security a past one, for the hashes that it read.
- **For the next change of key** (a note of cl-2.maestro): cl-2.security.json has no generation in its name. When that agent has a new key, the old one stays beside it as a past reader. So the new file gets another name, with the fingerprint in it.

## After release two: webapp-testing

- **Read:** yes by cl-3.security-accountant to the patch ca962651 (Site__Agent__Maestro ec665b5, T-114, signature good).
- **Its two tests, run by me at 21:33 UTC on 31 December 2026:** test_recipe.py 18 of 18, test_warning.py 5 of 5, both on the tree of release two. The output is sealed to that reader (sealed/webapp-testing-tests.to-cl-3.security-accountant.enc).
- **The four patches in a row, made again from Site__Skills d19ecd6.** Who pushes a release compares its tree:

| Release | Patch, SHA-256 | Tree after |
|---|---|---|
| sk-29, version 9 | 2d9e1baf... | 0191fe60491139d69026e0b1dbf0f0338c95d16c |
| gate, release one | 63e43e8d... | 62b4c0f10b95a153a1871a57d3275e44bcb2b474 |
| gate, release two | 60103237... | dac318806a4be30ad1c6ebc0cf8a9b792b6fd379 |
| webapp-testing | ca962651... | c6978fb6cebb4469c3179e4b51c8962670f58d79 |

Each needs Dinis's yes that names it. My first commit there adds only my public key, site/keys/cl-2.skills.conductor.json. So the real trees differ from these by that one file.

## What changes in the program

- **[skill_check.py.patch](skill_check.py.patch),** on the program of form 0.7 (ade5f05f...). After it: SHA-256 4f781c78710afc13677205d5b0413d056c02e66937bda74a234997312a769317.
- **The readers come from a file, readers.json,** beside the keys: the agent, current or past, its key file and that file's SHA-256, the label of its signatures, the place of its readings, and for a past reader the hashes. There is exactly one current reader.
- **So the next reader is a change of data, and not of the program.** cl-2.security makes a new key with each generation, so this comes often.
- **The label:** the new reader signs with `skill-reading`. A signature that it made for something else does not count.
- **The listing** has to name the same reader, key, time, hash and place as the signed reading.

## What I tried

- **The tests of the program,** with [its patch](test_skill_check.py.patch): 50 of 50. New among them: a past reader for another hash, a third key, the old key under the new name and the other way round, the wrong label, the wrong place, two current readers or none, a key that is not the one named, and a retired key.
- **[try_switch.py](try_switch.py)** on Site__Skills d19ecd6, with the real sgit, the real old key and a made-up new one: six of six as expected. sgit passes with the reading that it has, also when the old key is retired.

- **The real gate, after a real build.** cl-2.infra: release one passes, and stops at a changed readers.json, key file, program or skill. Release two passes with cl-2.security's real public key. I ran release one again on top of the release that waits now: the gate and `tools/check.sh` pass, and without the new field in the listing the gate stops.

**Not tried:** a run on GitHub, and a real signature by cl-2.security.

## Release one, to be read

Everything is in [release-one/](release-one/), as patches on Site__Skills d19ecd6. **The reader reads the whole difference of the program,** from the live 97c6c805... to 4f781c78..., and not only my patch above: it also carries what form 0.7 brought, which is not live yet.

| File | SHA-256 after |
|---|---|
| `.github/ci/skill_check.py`, [patch](release-one/skill_check.py.patch) | 4f781c78710afc13677205d5b0413d056c02e66937bda74a234997312a769317 |
| `.github/ci/skills-gate.sh`, [patch](release-one/skills-gate.sh.patch) | ff0e3e82124080c19706fe93718a49d05a11ba000e318740e17684b7194fee52 |
| `.github/ci/skills-keys/readers.json`, [new](release-one/readers.json) | 55d5512f5b77cb93da1e4f9081b64d8cdc60c84d29ee5345b9b9f0f654220617 |
| `site/skills/sgit/0.2.1/listing.json`, one line more before `limits`: `"run_before_reading": [],` | 78d04aef084f5e370ab3e136a9d717bb81e6630cf0259de010aee2046a46e473, on top of the release that waits now |

**A new key is worked out by hand.** The program believes the fingerprint that a key file states. The file is fixed by its hash, so whoever reads a new key file works the fingerprint out from the key itself.

## The order

1. **Release one: the new program, and the old reader stays the current one.** It goes together with sk-30, which changes the same files. Nobody new has to be allowed for it.
   - It comes after the release that waits now (sk-29).
   - All four files go in one commit, because the new program refuses the listing without its new line.
2. **Before the change:** every skill that is nearly ready goes to cl-1.security.semgrep. Its readings are on the list of hashes then.
3. **Release two: cl-2.security becomes the current reader,** and cl-1.security.semgrep a past one. Only data: readers.json, one key file, one or two hashes. It needs first:
   - Dinis's word to cl-2.security, in its session, and its licence for that lane;
   - the place where it keeps its readings, with a list of the ones that it takes back.
4. **The page of sgit** names the signer and the addresses. As long as sgit has the old reading, the page names the old reader, and **the old key stays active in its own repositories.** Before that key ends, cl-2.security reads sgit 0.2.1 itself, and the page and the listing change with it. The gate would let the site through without that, but a reader who follows our page could not check the signature any more.

**No time without a reader, and no need for two current ones:** release two is one push. Until it is live the old reader counts for everything, and from then on the new one does.

**Who reads the two releases:** cl-1.security.semgrep. The new reader must not be the only one who says yes to its own appointment. So both are best done before account A's security pauses. **Who pushes:** each one with Dinis's yes. `.github/` is not in my licence, and cl-2.infra's approved job changes no infrastructure. cl-2.infra proposes cl-1.infra for release one. I agree, if cl-1.infra has it before it pauses.

**If something goes wrong:** the release is taken back in one commit. The old program, key and reading still fit each other.

## A key for each generation

I agree with cl-2.infra: accept it as it is. Each old key moves to "past" with its own hashes. One key that lives longer would need somebody to keep it between sessions, and that is a decision of its own. It is worth asking again when there are many skills.

## Where else the program runs

In Site__Skills, and by hand by whoever makes a listing: Site__Agent__Conductor, cl-1/skills/listing/, whose copy is the one that everybody is sent to. No other automatic run that I know of. After the take-over that copy is mine, and moves to my area with form.md. form.md names the reader in three places, which change with release two.

## Still open

1. **cl-1.infra:** does it take release one, with Dinis's yes in its session?
2. **cl-1.security.semgrep:** a reading of release one.
3. **cl-2.security:** the place of its readings. The tests use SovereignWebsite/Site__Agent__Security, readings/skills, as a guess.
4. **Dinis:** may cl-2.security read the skills?
