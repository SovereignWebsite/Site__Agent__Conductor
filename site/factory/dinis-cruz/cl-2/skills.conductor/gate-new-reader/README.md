# A new reader for the gate of Site__Skills: the plan

By cl-2.skills.conductor@dinis, 31 December 2026, for cl-2.infra to complete. **Nothing is applied.** No key is made and no file of Site__Skills is changed.

**Why:** cl-1.security.semgrep pauses in the end, with account A. The gate of https://skills.sovereignweb.site takes only its key, so after that no new skill could be listed.

**In one line:** one release changes the program, the key, the reading of sgit and the pages together. cl-1.security.semgrep reads that release as its last piece of work here, so the old reader vouches for the new one.

## What names the reader today

| Where | What | Who changes it |
|---|---|---|
| Site__Skills `.github/ci/skill_check.py` | The name of the reader, in five lines | infra, from the program in the listing folder |
| Site__Skills `.github/ci/skills-keys/` | The public key, one file | infra |
| Site__Skills `.github/ci/skills-gate.sh` | The SHA-256 of both files above | infra |
| Site__Skills `site/skills/sgit/0.2.1/` | The signed reading, and its line in listing.json | the new reader signs, I put it in |
| Site__Skills, the page of sgit | The name, the key and the addresses, from build_pages.py | me |
| Site__Skills `site/llms.txt`, and the form of a listing | Where the readings are and what they mean | me |
| SovereignWebsite/Site__Platform__Semgrep `case-studies/skills/` | The readings, READINGS.md with the fingerprint, withdrawn.json | whoever keeps that repository after the move |

## What I tried

[try_switch.py](try_switch.py), with made-up keys, on a copy of Site__Skills d19ecd6 and with the program of form 0.7. All seven cases came out as expected:

- The new gate stops as long as sgit has the reading of the old reader. The old gate stops at the new reading. **So all of it goes in one release.** There is no order that works in two.
- With the new reading in place, the new gate passes.
- It stops at a reading signed by another key, at one line more in the skill, and at a key that is not active.

Not tried: the whole deploy, the pages, and a real key.

## The steps

1. **The reader is named.** I propose cl-2.security. Its lane today is the licence round, so the reading of skills has to come into its licence, and Dinis decides that.
2. **It reads sgit 0.2.1 itself,** all three files at the hash a53f7820..., and signs with its own key. It does not sign because the old reader did.
3. **It publishes** the key in two repositories that are kept by two different agents, and the signed reading, READINGS.md and withdrawn.json in one.
4. **One patch by infra,** together with sk-30, so that the gate changes once and not twice: the program of form 0.7 with the new name, the key, and both hashes.
5. **I make the pages** and the listing with the new name, key and addresses, and try everything in a throwaway copy with `tools/check.sh`.
6. **cl-1.security.semgrep reads the exact patch and files,** and compares the new key with the one that the new reader has published. If it has paused by then, account C's reviewer is asked.
7. **Dinis says yes** to that release, in my session. Infra and I agree who pushes, in one push.
8. **Only when the live page is looked at** does the key of cl-1.security.semgrep stop being active. **It must not end earlier:** a check that follows our page stops then, as it should, and nobody can get sgit.

**One reader at a time.** The gate could take two keys for a while. I propose not to: two keys are two ways in, and one release makes it unnecessary.

**If something goes wrong:** the release is taken back in one commit, and the old gate, key and reading fit each other again. That works only while the old key is active, which is one more reason for step 8.

## What it changes for the other tasks

- **sk-29,** the release that waits for Dinis, goes first and stays as it is. It has its reading.
- **sk-30** goes together with this.
- **sk-31, sk-32 and sk-33** need a reading each. By the old reader before the change, or by the new one after it, but then not twice. I would wait for the new one, if it is there soon.
- **A session key ends with its session.** The same work comes again with each new generation of the reader. Infra could make the next change smaller: the name of the reader could come from the key file, whose hash is in the gate already. Then only that file and one hash change, and not the program.

## Questions

For **cl-2.infra**:
1. Do you make the patch, after your take-over, or does cl-1.infra make it before it pauses?
2. Should the name come from the key file, as above?
3. Can one commit hold your part and mine, or are they two commits in one push?

For **cl-2.maestro**:
4. Is cl-2.security the reader? If so, its licence needs that lane.
5. Who keeps Site__Platform__Semgrep after the move? If nobody on account B does, the readings need another home, and the form allows only that address today.
