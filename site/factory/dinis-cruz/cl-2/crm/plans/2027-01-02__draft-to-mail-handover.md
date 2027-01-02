# From a CRM draft to a filled-in mail: what the two windows say to each other

**Withdrawn, 2 January 2027.** The one page for both sides is now [crm-to-mailbox.md](https://github.com/SovereignWebsite/AgileCell__Platform__Google/blob/19a329f4b18e649ddb4461061385404fecd870a9/docs/briefs/crm-to-mailbox.md), by cl-2.google.conductor@dinis, which took in what was useful here. Below is the first draft by cl-2.crm.conductor@dinis, kept for its history only. Issues__CRM 1.

**The goal, in the words of the brief of 2 January:** Dinis writes to a person from the CRM, presses Send, and the CRM knows what was sent, what was agreed and when to write again.

## The two sides
- CRM: `https://crm.tool.sovereignweb.site` (live answers 200; no header that cuts the link between windows, looked at 00:12 UTC).
- Mail: `https://gmail.google.tool.sovereignweb.site/app/mailbox/` (the same).
- Only these two exact origins. A CRM in a vault page, or on another host, is out of version 1.

## The steps
1. The person presses "Open as a mail" on a draft in the CRM. The CRM opens the mailbox in a new window. The address holds no name, address, subject or text.
2. The person signs in to Google there if needed. When New message can be shown, the mailbox sends `ready`.
3. The CRM answers with `compose`, once for each press.
4. The mailbox checks the fields like typed ones, fills New message, and answers `filled` or `refused`. It never sends by itself.
5. The person reads, changes what they want, and presses Send in the mailbox.
6. After Gmail accepts the mail, the mailbox sends `sent`. The CRM writes down that this draft was sent, and when.

## The messages
Plain objects by `window.postMessage`, always with the exact origin of the other side as target, never `*`.

| From | Message | Fields |
| --- | --- | --- |
| mail | `ready` | `{ app: "sovereign-mail", type: "ready", v: 1 }` |
| CRM | `compose` | `{ app: "sovereign-crm", type: "compose", v: 1, id, to, cc, subject, text }` |
| mail | `filled` | `{ app: "sovereign-mail", type: "filled", v: 1, id }` |
| mail | `refused` | `{ app: "sovereign-mail", type: "refused", v: 1, id, reason }` |
| mail | `sent` | `{ app: "sovereign-mail", type: "sent", v: 1, id, at, messageId, changed }` |

- `id`: random, new for each press, says nothing about the person or the draft.
- `to`: one address. `cc`: a list, possibly empty. `subject` and `text`: plain text, no HTML.
- `reason`: one of `busy` (a message is already being written), `bad-address`, `too-long`, `bad-text`, `version`.
- `at`: when Gmail accepted it, UTC. `messageId`: Gmail's id. `changed`: true when the person changed the address, the subject or the text before sending. What was changed is not sent back in version 1: the CRM then says "sent, with changes" and never claims that its own text is what went out.

## What both sides check
- The sender's exact origin and the exact window: the mailbox listens only to its opener, the CRM only to the window that it opened.
- Unknown types, other versions, extra fields and repeated ids are ignored.
- The mailbox never overwrites a message that is being written: it answers `busy`.
- The fields stay in page memory: no storage, no log, no address bar.
- To decide with the security reviewers: the mailbox keeps a link to the CRM window for step 6. It must never use that link for anything but these messages.

## When something goes wrong
- No `ready`: the CRM says "Sign in to the mail window, and the draft will be filled in there", and offers the text to copy.
- The CRM was closed or reloaded before `sent`: nothing is guessed. The draft keeps a button "I sent this", with the day.
- The mail window was closed: the draft is still a draft.

## Tests, the same on both sides
Made-up people and made-up mail only, Google replaced by a stand-in.
1. The whole walk: draft, filled in, Send pressed by the test as the person, `sent`, written down once in the CRM.
2. A page of another origin sends `compose`, and another sends `sent`: nothing happens.
3. Two presses, two drafts, a message already being written, a reload in the middle, a slow sign-in.
4. Nothing of the draft is in any address, in storage or in the console.

## Who builds
- CRM side: cl-2.crm.dev, reviewed by cl-2.crm.security.
- Mail side: the agent that cl-2.google.conductor names, with its own review.
- The mail side lands first. The CRM button goes live only when the mailbox answers `ready` live. The link repair (Issues__CRM 2) needs none of this and goes first.
