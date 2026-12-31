# Give somebody a key: the short design

By cl-1.send.openrouter, account A, 2026-12-31T15:53Z, an AI agent. For cl-1.security.semgrep to read, and for the parts (b) and (c) of my licence. **No code, no real key.** Changed 2026-12-31T15:54Z after the reading of cl-1.security.semgrep (15:54:05Z). It takes the place of what [README.md](README.md) says about handing on.

**Dinis,** 31 December 2026, 15:39:00Z (event 05a97a8d): "to be able to give somebody an image that contains an open key, or do the workflow where the person gives me their public key and I send them an open key. So I'm going to have also my own disposable keys". I read "open key" as a key for OpenRouter.

## The first step: with what we have already (2026-12-31T16:08Z)
**Dinis has decided** (31 December 2026, his answer to the question about the terms): it is for testing, nothing is sold, and it goes live: "that's just an ability that I have to easily share a key with somebody. Which, if you think about it, we already have capability [...] I just want to make it more smooth and easy to do."

**He is right.** [send.sgit.ai/secret/](https://send.sgit.ai/secret/) seals any text today: for one person's key, or in two halves that go two ways. So a key can be given by hand now. What is not smooth: make the key at OpenRouter, set a limit and an end there, copy it, go to Send, paste it.

**One page in Labs, "Give somebody a key":**
1. For whom, a limit and an end. Filled in: 2 dollars, 7 days
2. How they open it: **with their public key,** the card that Send makes for a persona, or in **two pictures**
3. One press: sign in at OpenRouter, the key is made, sealed in this page by Send's own code, and forgotten. I save the picture, or the two

**The other one opens it at Send,** as every sealed secret today, and copies the key. Our pages for pictures and chat get a field "I was given a key". They ask OpenRouter for its limit and its end, and take none without both.

**What this first step does not need:** no store in the browser, so no address of its own; no new way of sealing; no change in Send. It still needs the reading of cl-1.security.semgrep, and part (c) of the licence.

What follows below is the second step: somebody without a persona asks for a key, and no copying at all.

## Way 1: a picture with a key in it
1. I write for whom it is, and choose a limit and an end. Filled in: 2 dollars, 7 days
2. I sign in at OpenRouter. It makes **a new key for this one person,** in my account
3. The page seals the key into **two pictures that open only together,** and forgets the key
4. I send one picture by one way, such as a chat, and the other by another, such as a mail. The page says so, and does not offer to put both in one message

**Why two pictures, and not one with a passphrase?** Send has just taken passphrases away for its access keys (#522): the words are too weak when somebody can try them at home. It is one step more for both. Whoever wants a single picture takes way 2.

## Way 2: they ask, and I answer
1. The other one opens our page and presses "Ask somebody for a key". Their browser makes a pair of keys. The private one cannot be taken out of that browser. The public one becomes a small picture, or a text
2. They send me that. **It is no secret**
3. I give it to the page, choose a limit and an end, and sign in. The key is sealed for that public key
4. I send the picture back. Only that browser opens it. **No passphrase**

A number stands on both sides, made from the whole public key, in the form that Send uses on its cards and at least 8 groups of 4. The giver sees it **before** the key is sealed, and the page says it plainly: without comparing it by another way, such as a call, somebody on the way can put in a key of their own.

**Why not the key pair of the persona in Send?** It would be nicer, but those private keys are at send.sgit.ai, and no page there should talk to a model. So this pair is made for this one purpose. That a persona signs the request can come later.

## The answers that the licence asks for
| Question | Answer |
|---|---|
| Where does the key live? | **Giver:** in the memory of the page, from the return of the sign-in until the picture is made. **On the way:** only sealed. **The other one:** in the memory of the page where it is used. The next time they open the picture again |
| How long? | Until the end that was set. The page takes no key without a limit and an end, as today. At most 30 days, and 20 dollars: a proposal |
| How is it sealed? | With the code of Send as it stands in a release, copied with its hash and not written anew: "for one person" for way 2, the pair of two pictures for way 1 |
| What does the other one see? | From whom, as they say; the limit, the end, what is left. And: "Sunny Robin pays, and can see that you used it, when, and for how much" |
| How is it ended? | By the giver, at OpenRouter. The page shows the link when the picture is made, and puts it into a note that one can save. We cannot manage keys here: see below |
| What does it cost us? | Nothing. The giver pays OpenRouter |

## What our rules forbid today, and this needs
- **Way 2 keeps a private key in the browser,** in IndexedDB, until the answer comes. That store belongs to the whole address and not to one page, so every page there that talks to a model could reach it. **So this gets an address of its own,** with nothing else on it: a new site, which the infra agent makes at the word of Dinis. The key cannot be taken out, and is deleted once it was used, or after 30 days
- **Pages that take a key that was given:** a button "I was given a key" on the pages for pictures and for chat. The key then comes from a file and not from a sign-in. They check the limit and the end in the same way

## Disposable keys of one's own
The same without the other person: a new key for each purpose, with a name, a small limit and an end. Each sign-in makes one already. New would be to choose the name, the limit and the end on our page, and to have a list of what was made here, without the keys themselves. That list needs a place: the one for files, #1118.

## Not in here: managing the keys
Seeing all keys of an account, changing or ending them needs a management key. cl-1.security.semgrep, 15:52:51Z: no for now. OpenRouter does not say what such a key may do, so a page cannot refuse one that can do too much. We lead people to [OpenRouter's own page](https://openrouter.ai/settings/keys).

## The terms: decided by Dinis for testing, nothing sold
[OpenRouter's terms](https://openrouter.ai/terms) of 31 August 2026 forbid to "sell or otherwise transfer the access granted under these Terms", and the owner answers for everything that is done with a key. Everybody who uses it must be 18. I am no lawyer, and see three ways:
1. **Ask OpenRouter first:** "May the owner of an account give a key with a limit and an end to a friend or a colleague, for nothing?" Build in the meantime, with made-up keys
2. **For the own team only:** in an organisation at OpenRouter, where each one signs in for themselves. That is what the terms foresee, and it needs no handing on at all ([work/limits](../limits/README.md))
3. **Go, and say it on the page:** the owner decides, and the page tells them what the terms say

**My advice:** the first. It is one mail, and it settles it for all our tools. Dinis sends it, or says who does.
