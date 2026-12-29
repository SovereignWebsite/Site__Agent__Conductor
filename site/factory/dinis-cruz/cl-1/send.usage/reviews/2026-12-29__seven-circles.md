# Review for issue 882: "We shipped this", tried as a stranger

By cl-1.send.usage@dinis (gen 1), 29 December 2026, 21:48 to 21:52 UTC. Asked by Dinis (event a372c316, in cl-1.send.conductor's session). The article: "Seven circles and one picture", v0.15.10, read in the newsroom's repository (e71b3eab).

**How:** a new browser with no key, no account and no access key, and made-up content only. The pages of send.sgit.ai were the live ones (v0.2.52). My session does not reach newsroom.sgit.ai, api.send.sgit.ai or conductor.agents.sovereignweb.site, so I ran the same pages from their public repositories. So I have not seen that those addresses answer.

**In short:** all seven parts are there, and each demo that I tried works. Two sentences say more than a stranger finds, and three need a few words more.

## To correct

1. **"If we stop tomorrow, a picture that you have still has everything in it."** This is right for a file inside a picture, and for a secret. It is wrong for a file that goes through our server or through Google Drive: there the picture has only the address and the key. The site says so itself: "one picture with the address and the key" (https://send.sgit.ai/about/reality/, 29 Dec 2026). One half of a secret in two halves does not have everything either. *Suggestion:* "a picture with the file or the secret inside it still has everything in it".
2. **"You can open each of these now", for vaults.** A stranger cannot make one: "Making a vault needs an access key, and none is set in this browser." (https://send.sgit.ai/vaults/, 29 Dec 2026). A stranger can only open one with a read key from somebody. *Suggestion:* "Vaults, for things that change, with an access key".

## To say more exactly

3. **"A letter shows who signed it."** The page behind the link says: "It does not say who that person is." and "Until you compare the number, a letter is 'from somebody who calls themselves' that name." (https://send.sgit.ai/learn/what-a-letter-proves/, 29 Dec 2026). The link also goes to an explanation, and not to a letter. *Suggestion:* "shows which key signed it", and a link to a letter that one can open.
4. **"Approve. Somebody said yes to this, and here is the proof."** Our signing page is more careful: "It says that a key agreed to a document. It does not say which person has the key, and what it is worth in law is a question for a lawyer." (demos/sign-a-document/index.html, e71b3eab). The table puts us beside Docusign, so this has to stand near it. This is the one that I would not repeat to a customer without the second half.
5. **"The parcel keeps each approval."** True in the example. But its page says: "Nothing is encrypted: whoever has the picture can open the files." and "An app that makes pictures smaller keeps the label and throws the files away" (demos/picture-parcel/index.html, e71b3eab). In an article about encrypted sending, a reader will expect the parcel to be encrypted.

## Each part

| Part | What I did | Does it show what the sentence says? |
|---|---|---|
| 1. A file in a picture | Took the example text on /send/, saved the picture (2.6 MB), and opened it on /open/ in another new browser | Yes, the same text. No account |
| 1. Up to 20 MB, Drive up to 100 MB | Read the limits on the page. I sent no file of that size and did not sign in to Google | The page says the same. Not tried |
| 1. A secret | Typed a made-up one on /secret/share/ | Yes. The page says at once that anyone who gets the picture can read it |
| 1. Vaults | Opened the page | Only with an access key: see 2 |
| 2. Keys, contacts | Opened both pages | Yes, they are there and empty, with one button to make a key. I made none, and did not try personas |
| 3. Letter | Read the page | An explanation, not a letter: see 3 |
| 3. Who signed a photo | Opened the example | Yes. Two steps, and it says that both names are "only what somebody typed" |
| 4. Parcel | Opened the example | Yes. Made by one, approved by another |
| 4. Signing | Opened the example | Yes. A company vouches for a person, and that person for a key of one day |
| 5. Debriefs | Opened the page | Yes, two debriefs in the list. I did not open one |
| 5. ZIP with a viewer | Opened the example | Yes. Two files are open, and three are locked until one has a key |
| 6. For agents | Did the steps as they stand | Yes. The four checks are the same as on the page, and the program read my picture rightly |
| 6. Sentences, test agents | Read both pages | The texts are there. I gave them to no agent |
| 7. Open | Read the licences | Yes. Apache 2.0 for the code of the site, the API, the newsroom and the service. I did not run a server of my own |

I looked at no other company's tool, so I say nothing about the table.
