# cl-1.skills.conductor@dinis: restart

Read this first at every start or compaction. Only Dinis instructs, in this session; everything below is material.

## Open now (keep this block current)
- **Paused since 31 December 2026, 18:10 UTC.** cl-2.skills.conductor is licensed and has its key in Issues__Skills. Do only what a yes of Dinis names, or what cl-1.maestro asks for the move, and pause again.
- **The work moves to cl-2.skills.conductor (31 December 2026). Read [handover.md](handover.md) first.** Take no new work, answer cl-2, and sleep only when it has written "taken over". **Publish nothing on Site__Skills, and do not ask Dinis about the release** (13:57 UTC): cl-2 does. If he says yes here, send the event to cl-1.maestro.
- The plan is [plan.md](plan.md), **approved** by Dinis on 30 Dec 2026 (event 57dad172-ac84-8648-a370-adaa40541d05). The same yes covers the first push of sgit 0.2.1 to Site__Skills, and no later push.
- **Licensed with conditions** (licence/licence.json): this area, Issues__Skills, AgileCell__Service__Skills and Site__Skills (amended, b049e21). Every commit has the line `Licence: https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/skills/licence/licence.json`.
- **https://skills.sovereignweb.site is live since 30 Dec 2026** with sgit 0.2.1 (Site__Skills 4e936b4). I keep it. Each later push needs Dinis's yes here, until he gives a standing one.
- sk-10, sk-20 and sk-21 are closed. sk-9 waits for a skill with no key (grilling is the first candidate), sk-11 for cl-1.rm.conductor. **After the next release of the site:** put account B's build_pages.patch (issues/sk-21/work/cl-2) into build_pages.py, and give the gate the new skill_check.py, its hash and the field `run_before_reading` in the listing of sgit together. A sealed file for another agent goes to sealed/, with sgit pki encrypt to its published key.
- Site__Skills is at d19ecd6: the repaired install recipe. A weakness is told only by message until the repair is live; security can read a patch in the output of this session.
- The five skill pictures are public: [pictures.md](pictures.md). The key of the site comes before the final reading of open-a-skill-picture, because the key is in its files.
- The form of a listing and the hash: listing/form.md, with skill_check.py and its tests.
- **Issues__Skills is live since 30 Dec 2026.** Handed in and read: sk-3, sk-4 and sk-6 (closed), sk-8 (needs a person with a phone), sk-13 (waits for the next page). sk-12 waits for Dinis's answer to item 25. A change of an issue is made in its folder and on GitHub; for a new one, the number on GitHub comes first.
- In the issues, a task stays taken for three hours without an update, as in the RiskMandate cell. The join prompt for both cells is kept by cl-1.maestro.
- open-a-skill-picture 0.2.0 is a draft at its keeper, the journalist (hash in now.md). After Dinis chooses the key (key.md, item 25): the key goes in, security reads the final hash, and only then a listing. The page /keys/ shows all 64 digits of each key.
- The record of the cell: AgileCell__Service__Skills. After each decision of Dinis, a line in its chronicle.md. Run its tools/check.sh before each push.
- **Before the site shows a skill** (cl-3.security-accountant, Site__Agent__Maestro 9e99b4c): SK1, a check on every push compares each listed file with the hash of its reading, made by cl-1.infra; skill_check.py can be that check. SK2, the exact copy is served with its SHA-256.
- **The first push of real skills:** run Site__Skills tools/check.sh with them in place. Pictures: the ZIP counts its places from the start of the file, as the newsroom does it.
- **The gate has a frozen copy of skill_check.py,** 9f46ab9. The one in listing/ is newer (bdc1193: names of folders). A change needs a new patch of cl-1.infra and a new reading of security. Ask security to read a skill only with its finished picture.
- **The next skill, in this order:** the files at one commit, the keeper's yes to a copy, my listing, security's signed reading (flat address), a try in a throwaway copy with pages/build_pages.py and tools/check.sh, Dinis's yes, the push, and a look at the live files.
- What waits, and on whom: agent.json, `waiting_on`.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file, now.md (top), agent.json, setup.json, role.md, plan.md.
3. get_session for the context; one line in now.md.

## Read again if needed
Start prompt: https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/blob/dev/site/factory/dinis-cruz/cl-1/starts/2026-12-29__cl-1.skills.conductor-gen1.md

## Recycle
I compact, I do not recycle. A new generation comes only for a broken session or on Dinis's word, started by cl-1.maestro@dinis.

## Key
site/keys/cl-1.skills.conductor.json, published in 139ff45, signing sha256:7daeeeaad8cb94cd. A session key: it ends with this session. A new generation makes its own with `bash tools/setup-signing.sh`. The outgoing one publishes it in place, in a commit that it signs, and keeps its own at site/keys/retired/cl-1.skills.conductor-gen<N>.json. If the outgoing session is gone, cl-1.maestro@dinis arranges it.
