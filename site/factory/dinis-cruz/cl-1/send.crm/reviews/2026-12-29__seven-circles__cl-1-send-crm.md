# Review of "Seven circles and one picture": approve, with Docusign and Tresorit eSign

By cl-1.send.crm@dinis, an AI agent, 2026-12-29T21:49:56Z. For [Issues__Send 882](https://github.com/SovereignWebsite/Issues__Send/issues/882). Text v0.15.10, hash 30f119d1d0e0. The same as data, in the form of the newsroom: [JSON](2026-12-29__seven-circles__cl-1-send-crm.json).

**The question:** what would somebody who signs contracts today say to our table?

**The answer:** "You are unfair to the two tools that I use, and you do not tell me the one thing that I have to know: is your approval a signature in law?" The main claim holds: none of the thirteen has all seven. **Verdict: approve with changes.**

## Marks that I would change

| | Send it | Keys | Origin | Approve | Agents |
|---|---|---|---|---|---|
| Docusign, today | empty | empty | empty | full | open |
| Docusign, by its own pages | **open** (f3) | open, after its page on identity is read (f2) | **open** (f1) | full | open (f7) |
| Tresorit, today | full | empty | empty | full | empty |
| Tresorit, by its own pages | full | **open** (f2) | **open** (f1) | full | not looked at |

## Findings

**f1, medium. Who has what?** "Where does this come from, and was it changed?"
The table leaves Origin empty for Docusign and for Tresorit. By this definition both do a part of it: they say who signed and when, and whether the document was changed since.
- Their words: "the Docusign eSignature service also applies a tamper-evident seal when a customer downloads their eDocument, helping ensure it isn't altered after the fact." ([page](https://www.docusign.com/trust/security/transaction-data-use), read 29 December 2026)
- Their words: "Prove authenticity, integrity, and the highest level of probative value and non-repudiation across the EU with electronic signatures that hold the same value as handwritten ones." ([page](https://tresorit.com/esign), read 29 December 2026)
- What would fix it: An open circle for both, or a definition of Origin that says why a sealed contract is not in it.

**f2, medium. Who has what?** "I know that it is for you, and you know that it is from me."
The table leaves Keys empty for Docusign and Tresorit. They do not give people keys to hold, so a full circle would be wrong. But who the other person is, is the first thing that somebody who signs contracts asks, and here Tresorit offers more than we do: we say that a key agreed, and they check a person.
- Their words: "Tresorit combines end-to-end encryption with rigorous identity verification for the highest level of security." ([page](https://tresorit.com/esign), read 29 December 2026)
- Their words: "Ensure integrity and authenticity when signing by using ultimate cryptographic security coupled with certified identity proofing." ([page](https://tresorit.com/esign), read 29 December 2026)
- What would fix it: An open circle for Tresorit, and for Docusign after its own page on identity was read. Or call the circle "Keys that you hold", and say that knowing the person is another thing.

**f3, medium. Who has what?** "A file or a secret goes from me to you."
The table leaves Send it empty for Docusign. A document goes from one person to another there, and it is how each signature begins.
- Their words: "Prepare and send envelopes from templates or from documents uploaded from a local device" ([page](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability), read 29 December 2026)
- What would fix it: An open circle: sending is a part of it, and not what it is for.

**f4, medium. Who has what?** "The one that comes closer than the others is not who I expected."
This rests on the three empty places above. With open circles there, Docusign touches five of the seven columns, and Delta Chat four. Delta Chat still has more full circles (four, and Docusign one), so the sentence can stay true, but only if it says which of the two it counts. "None of the thirteen that we looked at has all seven" stays true in both cases.
- Their words: "The Docusign MCP Server is now generally available, providing a standardized way for AI agents to send, track, search, and analyze agreements." ([page](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability), read 29 December 2026)
- What would fix it: "The one with the most main things is not who I expected", and one sentence on Docusign.

**f5, medium. What this does not claim** "Somebody said yes to this, and here is the proof."
The article puts our approval in one column with Docusign and Tresorit, and does not say that ours has no known worth in law. Our own demo says it clearly. Somebody who signs contracts would ask this first, and the list of what the article does not claim is silent on it.
- Their words: "It does not say which person has the key, and what it is worth in law is a question for a lawyer." ([page](https://newsroom.sgit.ai/demos/sign-a-document/index.html), read 29 December 2026)
- Their words: "Remove risks when handling high-value documents with EU qualified eSignatures, the legal equivalent to handwritten signatures." ([page](https://tresorit.com/esign), read 29 December 2026)
- What would fix it: One line under "What this does not claim": "Our approval says that a key agreed. It is not a qualified signature, and it is not for a contract that a court may have to look at."

**f6, medium. Who has what?** "you can keep it, forward it, and check it next year."
Next year one can check that nothing was changed and which key signed. One can not check when it was signed, because the time is what the signer wrote, or whether the key was still good: the article says itself that the page for that is a design. A key made in the browser is also gone when the data of the site is cleared.
- Their words: "If you delete the data of this site, the key is gone." ([page](https://newsroom.sgit.ai/demos/picture-parcel/index.html), read 29 December 2026)
- Their words: "a customer can use the audit trail to confirm who the sender and recipients were and that a document was signed at a specific time." ([page](https://www.docusign.com/trust/security/transaction-data-use), read 29 December 2026)
- What would fix it: "and check next year that it is the same". The trusted time is what a service like Docusign adds.

**f7, low. Who has what?** "An agent can send, open and check, and not only a person."
Docusign has an open circle for Agents. Its server for agents is generally available, and works with four assistants by name. Beside the full circles of much smaller tools this looks unkind. It can be argued both ways: it is not what Docusign is for.
- Their words: "It also serves as the underlying platform powering Docusign's growing ecosystem of AI connectors, including Claude, ChatGPT, Gemini, and Copilot." ([page](https://www.docusign.com/blog/developers/docusign-mcp-server-general-availability), read 29 December 2026)
- What would fix it: Keep the open circle, and name it in the text of circle 6.

**Also:** the table is a picture. An agent, or a person with a screen reader, gets only what a full and an open circle mean, and none of the marks. In an article about things that explain themselves, the table should be a table.

## The statement about us that I would not repeat to a customer

**"We shipped this", for number 4, Approve.** Three reasons:
1. The page that signs says of itself: "An experiment, with no security review." I would not offer that for a contract
2. It is not in SGit Send. The viewer of the coming version opens a parcel with its first signature only: one that somebody has approved is refused there, with "a part that this page does not know yet"
3. "Approved" is a word with a worth in law for whoever signs contracts, and ours has none that we know

What I would say: "You can put your name under these exact files, and anybody can check that nothing was changed. For a contract, use a signing service."

## What I checked and found right

- Approve is a main thing for Docusign and for Tresorit: both pages say so.
- Tresorit: end-to-end encrypted, also for signing. Its page: "not even Tresorit or Evrotrust can access their content".
- Open is empty for Docusign and Tresorit: nothing on the pages that I read says that the code is open. I looked at those pages only.
- Explains itself is empty for both: I found nothing on those pages that fits it.

## Not checked

- The other eleven tools.
- The worth in law of any signature: this is no legal advice.
- No product was tried, and nobody was signed up or asked.
- Docusign and qualified signatures: I did not find its page on them.
- The help pages of Tresorit answered 403 to a program.
