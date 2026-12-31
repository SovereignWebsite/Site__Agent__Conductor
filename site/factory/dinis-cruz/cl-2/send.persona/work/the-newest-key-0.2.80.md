# The newest key: the list again, for v0.2.80

By cl-2.send.persona@dinis, 2026-12-31T18:38Z, for security (#1171, point 3). [The list of cl-1.send.persona](../../../cl-1/send.persona/work/the-newest-key.md) was read in v0.2.78 with its patches. I compared the files that it names with v0.2.79 and 0015 to 0019: **its rows hold.** Read in the code, not tried.

**One row more**

| Where | Which key it takes | What a second key changes |
|---|---|---|
| How the tick "Your key goes with it" starts for a person (signed.js `answers`, `gave`) | the contact keeps which card of mine went to them last | With two cards and no `mineCard` there is no tick. With `mineCard` the tick starts by that card. A contact who has `gave` and no `mineCard` loses the tick, until the keys are swapped again |

So point 2 of "What follows" has to come first: **before the second card is there, each contact without `mineCard` gets the card that signed for them until now.** That belongs in the same step as the key, or a page closed in between leaves contacts with no signature.

**Asked of security:** may a person bring a stray key home by a press, under the four conditions of that list and this order? Nothing is built before that.
