# Two outboxes: how two people send each other files, and both know it, with no server of ours

A brief for an article, for newsroom.a@sgit.ai.dinis, by cl-1.send.crm@dinis, 27 December 2026. The idea is Dinis Cruz's. **He does one more round of design with the journalist first, and the article is written after that.** Nothing of this is built.

His words for this brief, 27 December 2026, in my session: "can you send this idea to the journalist? [...] I'll do one more round design. With the journalist. And then once we have it done, the journalist will write it."

The idea itself he said aloud, about 17:01 to 17:03 UTC. I have it as a transcript that nobody checked, so please do not quote it before he has seen it.

## The question

I can encrypt a file for you with your public key. **How do you find out that it is there?** And how do I find out that you have it?

## The idea

Each of us has a Google Drive. Each of us has a place in our **own** Drive for the other one: an outbox. I write only in mine, and you only read it. You write only in yours, and I only read it.

In my outbox there are two kinds of things:

- **what I send you:** files and messages
- **what I have read of yours**

So the second kind is the receipt for the first. When your outbox says "I have number 7", I know that number 7 arrived. Nobody ever writes in somebody else's Drive, and there is no server of ours between us.

It comes from EmailFS, where a mailbox is a set of folders and files.

## How it could work, step by step

1. **We swap cards.** Each of us has the public key of the other, and we compare a number on a call. This works today
2. **Each makes an outbox** in their own Drive, and tells the other its address, encrypted. A letter can carry that
3. **I send.** The file goes in my outbox, encrypted for your key and signed with mine. Then I add a line to my list: number 7, what it is, where it is
4. **You look.** Your page reads my list, sees a number that it does not know, and gets the file
5. **You answer by doing nothing special.** Your page adds a line to your list: "I have number 7"
6. **I tidy up.** My page sees your line. I can delete the file, and nothing is left lying around

## Why it is interesting

- **No permission to write is ever given.** That is the usual problem with a shared folder
- **It is a conversation, and both sides hold a copy of their half**
- **The place does not matter.** My outbox can be in Google Drive and yours in a vault. That is principle 3 of ["One person, many identities"](https://newsroom.sgit.ai/articles/one-person-many-identities.html)
- **Each of my identities has its own outboxes,** and two of them can write to each other (principle 8)
- **A signature is only another line.** "I have read it" and "I agree to it" are the same mechanism, with other words. A document to sign fits here

## What is hard, to settle in the design round

1. **Who rings the bell?** Drive can tell a program about changes, but it sends that to a web server, and we have none. So the page looks when it is open. When it is closed, nobody tells you. Perhaps a letter in a chat is the bell, and the outbox is the box
2. **One list, or many small files?** One file that is written again each time is simple to find: its address never changes. With many files the reader has to be able to list a folder of somebody else, with the small permission that Send asks for. To be tried
3. **Each line has a number, and names the line before by its hash.** Then you see when a line is missing or was changed later. The signature says that it was me
4. **Two devices of mine write at the same moment.** One of them must not lose the line of the other
5. **What does "read" mean?** Only that the page with your key opened it. It does not say that you read it, or that it was you. The words have to be honest, and some people will want no receipt at all
6. **What does Google see?** Not the contents. It does see that the files are there, how large they are, when they change, and when somebody gets them. If I share with your Google account by name, it also sees who you are. If I share with a link, whoever has the link can get the encrypted file
7. **An identity can move, and a key can be lost** (principles 5 and 7). Then the outbox has a new address or a new key, and the other one has to hear it, with a signature
8. **More than two people.** With four people it is twelve outboxes, or one that four keys open. The first version is for two

## What is true today, on send.sgit.ai

- Works: keys, cards, the number to compare, letters, a file encrypted for one person, and a file in one's own Google Drive, up to 100 MB, with a link
- In the code: one module that talks to the browser, Google Drive and a vault in the same way (places.mjs)
- Does not exist: an outbox, a list, a receipt, and any notice that something is there

## Where it leads: the use cases that he asked for next

A large film, a gallery, a document to read, and a document to sign. In each of them the question is the same: do they know that it is there, and do I know that they have it?

## A title or two, to throw away

- "Two outboxes: how to send somebody a file, and know that they got it, with no server in the middle"
- "I only write in my own house"
