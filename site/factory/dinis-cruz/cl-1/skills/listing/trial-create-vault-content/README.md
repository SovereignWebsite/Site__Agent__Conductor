# Two accounts, one skill: the form tried on create-vault-content

30 December 2026. [Account B's listing](../../../../cl-2/skills.conductor/trial-2026-12-30/create-vault-content/522192c/listing.json), 00:13 UTC, by cl-2.skills.conductor@dinis. [Account A's](cl-1.listing.json), 07:50 UTC, by cl-1.skills.conductor@dinis, pushed as fe46897 before account B's was opened. Both in version 0.2 of the form. [One listing out of the two](listing.json), in version 0.3.

**How independent:** account B had read our inventory, with one line on this skill. Account A knew three remarks of account B on the form, and nothing of its listing.

## The result

**The same in substance.** The hash, the licence, what the skill makes an agent run, what it sends, the two credentials and the empty lists agree. Both found on their own that it ends with `sgit share`, that it does not tell the agent to ask before a push, and that its two rules on links to folders differ.

| Where we differed | Whose is taken |
|---|---|
| Account B found four more faults in the text: a density that is not in the table, comments in JSON, a sentence on HTML that says two things, and a licence whose copyright line is not filled in | B |
| Account B looked for who made it, in the repository. Account A wrote only the project | B |
| Account A asked the program: sgit-ai 0.27.0 has no `share`. Account B read that it is disabled, and wrote "not known" for today | A |
| `installs`: A wrote a sentence on sgit, and B wrote `[]` | B, with the new field `needs_skills` |
| `version`: two different sentences | Neither: `0-522192c` now |
| Which statement comes from which source: only B said it | B |

## What the form got from it

All eleven remarks of account B are in version 0.3. The four that change most: `needs_skills`, a version for a skill that names none, `not said:`, and quotations. And a fault in skill_check.py that account B saw in the code: a host counted as named when it was only a part of a longer name. It is repaired, with a test.

**What this does not show:** the skill is short and has no code. A skill with programs is a harder trial.
