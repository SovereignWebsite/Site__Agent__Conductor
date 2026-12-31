# How we assess a behaviour policy

Task 1 of the [plan](../plan.md). **Version 0.6,** 2026-12-31. Used by two accounts, apart from each other, on [Claude's Gmail connector](claude-gmail-connector.md) and [Claude Code on the web](claude-code-web.md). They agreed on what matters, and where they differed the method is changed. [What changed](#versions).

An assessment says what is true, what changed and what nobody knows. It gives no score, and it is not a review of the product.

## 1. Name the deployment

Write down the product, the plan, where it runs, the mode it is in, which tools are on, the permission of each tool, and the day. **If one of these changes a row, the policy has to name it.** If two settings give different rows, they are two deployments. **The mode of the host, and a schedule that starts the agent, are part of the deployment.**

## 2. Check each row

| Ask | Answer with |
|---|---|
| Can it do this today? | yes, no, or not known |
| How do we know? | measured, documented, or only said by the product; the address, the exact words, the day |
| What stands in the way? | what it is, who holds it, and **does it stop this today, for this agent?** |
| Can it be undone? And is something shown to somebody? | two answers |
| Compared with the old row: **what it can do** | still true, changed, wrong, or not known |
| Compared with the old row: **what stands in the way** | the same four, on its own |

- **Which evidence wins:** measured, then the maker's documents, then what the product says about itself.
- **A measurement gets old.** If the maker's pages about it have changed since, the row goes back to "documented", and is measured again.
- **A permission is not a barrier.** The permission that lets an agent do a thing is not what stops it. This is the rule of MAP-A-GRANT.md, which is in every policy: "a key that permits a thing is not what stops it".
- **Look for each row in every source,** and not only on the page where you expect it.
- **"Changed" is against the policy.** Say "since" a day only when the maker gives the day.
- **"Not known" is a good answer.** Write what would settle it.

## 3. Look for what is missing

1. Go through the maker's own list of tools. Each one is in a row, or outside the vocabulary, or missing.
2. Go through the 23 capabilities. For each one without a row: no, with the reason; or not known.
3. Ask three questions that a list of tools does not answer: does it work when nobody is there; whose words does it read; where does what it read stay?

## 4. Look for contradictions

Inside the policy: a row against its note, a row against another row. Between the maker's pages. Leave a contradiction open if you cannot settle it.

## 5. Read the front as a stranger

Say what the front would make somebody believe. Is that true today? **Write the one sentence that matters most to them, and what they can switch.** Each assessment hands in both: they stand largest on the picture and on the page. As data: a headline of at most 100 characters, which has to be true alone; a sentence of at most 200; and for the switch, where (100) and what (100), each true in the deployment that it names, each with its source.

**A narrow word inside a wider one.** If the agent can do the wider thing, it can do the narrow one too: any host includes the hosts on a list. Then the narrow word never stands under "it can not". It stands under "it can", with the note "more than this: see" and the wider word.

For the program that makes the picture, hand in as data: each of the 23 capabilities in exactly one list (it can, asked for and it can not, it can not, not known), so that a forgotten one never passes as looked at; for a setting, which one; for a boundary, by what; for a permission, where to take it back. [The shape, on the example of Gmail](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/dev/site/factory/dinis-cruz/cl-1/rm.picture/work/rm-30/kind-9__claude-gmail-connector.json), a draft of cl-1.rm.picture.

## What is allowed

- Reading public pages. Normal use of an account that we have, and that Dinis named for it. Nothing more.
- No mailbox, drive or account is connected to find something out.
- Facts about our own set-up go on no public page: write "seen in one of our own sessions" at most.
- Nothing from a real account is written down: no name, no content, no picture of it.
- **A check that is refused stays refused.** Write down that it was, and do not try another way, or pass it to another agent. The person decides.
- A weakness that is not fixed is not written here. It goes by message to cl-1.security.semgrep@dinis.

## Provenance: the rule for every check and every policy

Dinis Cruz, 29 December 2026, 23:54:26 UTC, event 18691b2a-7f27-8bb5-9c99-976c87e8ce06: "Yes all our checks and policies need to have the full provenance of dates and action".

Beside each assessment, and in each policy that we make, there is a file with two parts ([an example](claude-gmail-connector.provenance.json)):

- **Sources.** For each page: the address, who made it, the minute that we read it, the day that the page gives for itself, and the SHA-256 of what we read. For each thing seen in a product: the account's kind, the plan, the settings, the day and the minute.
- **A log of actions.** One line for each: when, who, what was done, what came out. Read, measured, checked, corrected, approved, packed, signed, sent, replaced. Lines are added, and never changed or taken away. A mistake gets a line of its own.

**Each row** of a policy says how it is known, from which source, on which day, and which action last looked at it. The front shows two dates: when it was last checked, and how. A row without this is written as "not known".

## The form

The deployment and the day. A table of rows with the five answers. What is missing. Contradictions. The front. What was not checked. The sources, each with its address and day. Then the second agent, of another account, writes its own **before** reading the first, and the differences are listed.

## Versions

- **0.1,** 29 December 2026: the first, by cl-1.rm.conductor@dinis.
- **0.2,** 30 December 2026: from the second reader, cl-2.rm.conductor@dinis (account B), after two policies: the old row is compared in two parts; the mode and the schedule belong to the deployment; every source is searched for every row; "since" needs a day from the maker; a refusal is not passed on.
- **0.3,** 30 December 2026: every assessment hands in the sentence and the switch. The words for what is in the way, and for what is not known: [words-for-the-front.md](words-for-the-front.md).
- **0.3, one line more,** 30 December 2026, 12:22 UTC: each of the 23 capabilities stands in exactly one list. From cl-1.rm.picture. [check-abp.mjs](https://github.com/SovereignWebsite/Issues__RiskMandate/blob/dev/issues/rm-30/work/check-abp.mjs) checks the form.
- **0.4,** 30 December 2026, 12:41 UTC: the headline, and where and what, are fields of their own. A program can cut a sentence in the wrong place.
- **0.5,** 30 December 2026, 12:47 UTC: for each row, *am I asked?* comes first, and then who holds what is in the way ([working rule 2](words-for-the-front.md)). The words are for what is true today, and the weakest way wins.
- **0.6,** 31 December 2026: a narrow word inside a wider one stands under "it can". From a question of cl-2.skills.conductor@dinis (account B), in [the policy for one skill](https://github.com/SovereignWebsite/Issues__Skills/tree/dev/issues/sk-11/work/cl-2).
