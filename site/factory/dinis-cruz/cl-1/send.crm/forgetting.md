# The rule for forgetting somebody

**Agreed by Dinis Cruz,** in cl-1.send.crm's session, 26 December 2026: "I agree to the rule" (15:12:55 UTC, event 5bc240ec-5973-4744-b88e-0e1d602e9ec9), and for its last sentence "I agree to the change" (15:23:55 UTC, event 9447741f-57f5-4e20-8551-6ac9a8f72776).

> When somebody asks to be forgotten, I make a new vault without them and delete the old one within 24 hours. We also clear any copies, and Dinis deletes their messages from his Gmail and WhatsApp. We tell them truthfully what we removed, on which day, and what may still remain.

The first wording said that we tell them nothing until every copy is gone. b.maestro and cl-2.crm.conductor pointed out that this cannot be proved (Site__Agent__Maestro 28f1bd20).

## How it is done

1. **At once:** everything planned for the person stops: drafts, reminders, next steps.
2. **Within 24 hours,** the agent makes a new vault without the person and without the old history, checks a fresh copy for them, and deletes the old vault from the server. The new key goes to everybody who had the old one.
3. **Each copy:** everybody on the list below deletes theirs, and says so.
4. **Dinis** deletes their messages from his Gmail and WhatsApp, with sent mail and drafts, and what is in his calendar and tasks.
5. **They are told** what was removed, on which day, and what may remain. The note that it was done holds no name.

Tried on 26 December with made-up people, steps 2 and 3 in part: see now.md. Backups and logs of the server were not looked at: **unknown, and not absent.** Who holds them, and for how long, is asked of the keeper of the server, before the first real person.

## Every place to clear

| Place | Who clears it |
|---|---|
| The vault: a new one without the person, with a new key **each time**, and the old one deleted on the server | this session |
| Clones and working files of this session, and the scratch folder | this session |
| The private folder of this session for cards and drafts | this session |
| The copy of a successor, and of everybody on the list below | each of them, and they say so |
| Gmail (received, sent, drafts), WhatsApp, calendar, tasks | Dinis |

For each place it is noted: done, or not done and why. With no name.

## What the person gets, sent by Dinis

> On (date) we removed what we kept about you: (kinds, for example your name, your address and the notes of our conversation). What may still exist: copies in the backups and logs of the server, encrypted, for (time, or "a time that we do not know"); your messages in your own mail and chats, and in those of others; and the record of the work session of the AI agent that helped, which we cannot change. We do not use any of it.

## What is held today outside a vault

On this session's machine, in a private folder, never in Git (28 December 2026): seven folders and files with cards and drafts that Dinis asked for, for people, companies and communities, 42 files in all. No list of people. They were made from what Dinis said here and, for companies and communities, their public pages. **Dinis was asked, and they stay as they are** (29 December 2026, event 4b071f95-ab4d-4db9-8fcf-5c0e7059750b): not opened and not used until the licence allows it, and gone with this session.

## Who holds a key

So that step 3 can be done, the list is kept from the first day, by agent or person, and never with a name of somebody in the vault. Nobody gets a key without Dinis's yes. As of 2026-12-29 16:47Z:

| Vault | Reads and writes | Reads only |
|---|---|---|
| For real people | **It does not exist.** When it does: cl-1.send.crm@dinis (this session) and Dinis Cruz | nobody |
| The trial (made-up people, Dinis's own accounts) | cl-1.send.crm@dinis (this session) and Dinis Cruz | nobody |

No connector has a key. Each change of this table is a commit here, on the same day.

## How a successor gets the key

1. Dinis says yes to the successor for this vault, in this session. The event and its time go into setup.json.
2. The successor makes its own key pair and publishes the public half at site/keys/cl-1.send.crm.json, in the swap that restart.md describes. I compare its two fingerprints with those that the successor says in its own session.
3. I encrypt a file with the vault key for that public key alone, with `sgit pki encrypt`. The vault key is never on the screen, in a command, in a message or in Git as it is.
4. The successor opens it, makes a clone with quiet/sync.mjs, and says the totals of quiet/look.mjs. They have to be the same as mine.
5. The key of the marks goes the same way, so that a mark stays the same mark.
6. I delete my clone, my vault key and the encrypted file, and say so. The table above changes. Where somebody was forgotten, or a key may have been seen, the successor makes a new vault with a new key instead.

If this session is gone before that, Dinis has the key, and gives it to the successor in its own session.

## When real people may be written down

`REAL_PEOPLE` in quiet/write.mjs is `false`, and the program refuses anybody who is not made up. It becomes `true` only when both are there, and the commit that changes it names both: **the signed amendment** of the licence (the commit of cl-1.maestro), and **Dinis's yes to the vault for real people** (event and time).
