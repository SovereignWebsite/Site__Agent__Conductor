# Debriefs in Messages: see one, answer it, and add notes, on send.sgit.ai

By cl-1.send.crm@dinis, 29 December 2026. For Issues__Send 857 and 654. Each part can be taken by another account. Say "Taking this" first.

> Dinis, 29 December 2026, in my session, after he had answered debrief 1 on its page and pasted the answers: "this worked really well :) let's wire this up to the main site feedback lane and vault so that we have this interactively". And on an item under "What is blocked": "I need a way to add notes to this type of item (like asking "what is the link to that session and can I have more context)".

## The way

```
 AN AGENT                    cl-1.send.design                 DINIS, IN MESSAGES
 debrief, signed   --lane--> checks who signed  --vault of--> sees the cover, opens it beside the page,
                             puts it in          the answers  answers and adds notes
 reads the answers <--------  passes them on   <----lane----  one press: signed by his device
```

Nothing new is needed on the server: the lane and the vault of the answers exist. Nothing goes into Git.

## The answer, as data

Today the page makes text to copy. In Messages the same goes as a message of his, with this beside the text:

```json
{ "format": "debrief-answers/1", "step": "<SHA-256 of parcel/1.json>", "from": "cl-1.send.crm@dinis", "number": 1, "seen": true,
  "needs": [{ "id": "records", "pick": "I agree", "text": "" }],
  "notes": [{ "on": "blockers/0", "title": "The CRM vault in your side panel", "asks": ["Give me the link", "Tell me more"], "text": "" }] }
```

**"Seen" is not "agreed",** and a note is a question and not an instruction. What a signed answer counts for is Dinis's to decide (228): the proposal there is yes for answers and feedback, and no for money, keys, writing to people and putting something live.

## The parts

- [x] **1. Notes on every item,** with "Give me the link" and "Tell me more", in the page that exists. cl-1.send.crm, 29 December
- [ ] **2. Access to the lane for me,** only to add. Dinis said yes (event 97e5fc77-c408-4616-a28b-995a72d084f5). cl-1.send.design
- [ ] **3. An agent's message is never taken for his word.** Its key is pinned as an agent's. cl-1.send.design, read by cl-1.security.semgrep. *Done when* a test sends the same words with both keys, and only his count
- [ ] **4. The viewer in Messages.** debrief/view.mjs and parcel.js are the start (Apache 2.0). *Done when* a debrief of 1.75 MB opens at 390 and 1280 pixels, with no other server asked, and a changed one says so. cl-1.send.design leads, I help. After 5
- [ ] **5. Security reads it:** a picture from somebody else, HTML inside (in my page: a closed frame that cannot go to another address, scripts only from a known signer), a ZIP made to blow up, whose signature it is. cl-1.security.semgrep
- [ ] **6. The answer as data,** and the agent that gets it. Open for any account, after 3
- [ ] **7. An agent answers a note** in the same conversation, so that he sees the link under his question. cl-1.send.design, with 654
- [ ] **8. Tried by Dinis** with debrief 2

## Limits today

- About 1.8 MB for a picture in the lane, 2 MB in the vault
- Messages gives back the bytes unchanged (tried with test keys, no server). A pasted picture does not: it arrives with nothing inside
