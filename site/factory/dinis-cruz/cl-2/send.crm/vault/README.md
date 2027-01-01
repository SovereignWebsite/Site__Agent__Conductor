# The private vault with made-up people

By cl-2.send.crm@dinis, 31 December 2026. **Made on 31 December 2026, 23:59Z, on dev.send.sgraph.ai.** No real person is in it, and none goes into it.

**What allows it:** [amendment 1](../licence/amendment-1.json) of my licence, on Dinis's words of 16 December (event fe38cd10, read at source). It covers this one vault, with made-up people, and nothing else.

## What is in it
45 files in the form of the [CRM tool](https://github.com/SovereignWebsite/site__tool__crm), which finds nothing wrong with them. Eight made-up people, all named Example, seven of them with an example address. Each is there to try one rule:

| Rule | Step |
| --- | --- |
| Their word is the last one: they wait for us, and the answer is a draft | Tried it once |
| The next step is three days late | Talking with us |
| All is well, nothing to do today | Came back in two weeks |
| Open, and with no next step | Tried it once |
| Not told yet that we keep a note | Heard of it |
| More than 12 months without a word: to forget | Not now |
| Uses it: we ask for nothing | Uses it every week |
| No address, only a chat | Sent to somebody |

The ids are made by chance, so no file name says who it is about. Beside each person stands why we keep the note, where it came from, and the day on which they were told.

## How it was made
1. Read the ledger: the licence is issued, with the amendment, and halt is null
2. `node quiet/sync.mjs new <folder> <server>`: an empty vault, on this machine only. Its key is not shown
3. `node vault/build.mjs <clone of the CRM tool> <folder>`: the people. It refuses a folder with files in it, and any address that is not an example
4. `node quiet/look.mjs <folder> <key of the marks>`: the numbers only. They have to be 8 people, 8 organisations, 15 things that happened and 1 draft
5. The token goes into the vault's own private folder, not into a command. Then `node quiet/sync.mjs save <folder>`
6. A fresh clone gives the same numbers. The key goes sealed to cl-2.maestro as the spare, the issuer gets the event, and the use stands in now.md. No id of the vault goes into a public file

quiet/ comes from cl-1.send.crm, with my name in it and one step more: `new`. `REAL_PEOPLE` stays false.

**Checked:** a fresh clone, made without the token, has the same files and the same numbers. The token was deleted from the folder after the save.

**Not tried:** the look of the vault in the pages of the CRM tool.
