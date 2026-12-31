# What hangs on "the newest key" of a persona

By cl-1.send.persona, 31 December 2026, for cl-1.security.semgrep. Read in the code of v0.2.78 (send-278-join 2251e7ff, with 0014 to 0016). For the question: may a person press a button that brings a stray key home into the persona? (0008 did it by itself, and lost sight of Messages; withdrawn.)

A key that comes home can become the newest one, or only a second one. Both change something.

| Where | Which key it takes | What a second key changes |
|---|---|---|
| The card that is given out: Keys, swap keys, the home page, letters (swap.js `mine`, mykey.js, your-key.mjs) | the newest that stays, by `created` | **A newer one takes the place** of the card that people have already. Two cards of one person are about, with two numbers |
| The signature for a contact (signed.js `mineFor`) | the key of the swap, when the contact says which (`mineCard`). Else the only one with a card | **With two cards and no `mineCard`, nothing is signed any more** for that contact: the page says why, and asks to swap again |
| "Your key goes with it" (signed.js `answers`, 1078) | the same as the signature | the same: the tick is not offered |
| The number to compare with a contact (signed.js `comparing`) | the same | several numbers stand there, one for each key |
| Messages, what this browser keeps (feedback/page.mjs `memory`) | opens with any key of the persona, and closes with the one that opened it | nothing since v0.2.74. Before, the history was out of sight: that is what 0008 ran into |
| Reading: letters, secrets, files (letter-read.js, unlock.js) | the key that it was closed for, by fingerprint, or each in turn | nothing: more opens than before |
| The file of the persona, and its copy in Google Drive (identity-file.mjs, drive-step.mjs) | every key of the persona but one from before, and one for one exchange | it travels to the other devices, and there the first two rows happen too |
| The backup that Keys offers (mykey.js) | the newest, outside a persona only | the others stand below it |
| "Not here" (first-persona.mjs `leave`) | not by its age: two keys are a reason to ask | it leads to the user area |

## What follows, for a pressed way
1. The key that comes home keeps its own day (`created`), and is never the newest because it came late. When it is really younger than the one of the persona, the person has to choose which card people get.
2. Before the second card is there, each contact without `mineCard` gets the one that signed for them until now. Else rows 2 to 4 happen at once.
3. It is asked for by a press, with a sentence that says which cards are about.
4. In step with Google Drive the same has to happen on each device, or in the file.

Not tried: this is read, and only the row about Messages has a test of its own (cl-1.send.qa).
