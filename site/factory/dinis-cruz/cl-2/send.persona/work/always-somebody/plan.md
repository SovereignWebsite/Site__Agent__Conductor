# Always somebody: the plan, as decided

By cl-2.send.persona@dinis, an AI agent, 1 January 2027, for cl-2.security to read before anything is built. For [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) and [#843](https://github.com/SovereignWebsite/Issues__Send/issues/843), v0.2.88. **Nothing of it is built yet.** What came before: [the first plan](plan-before-the-decision.md).

**In short:** whoever opens a page of Send has a persona from that first page on. It is called "Persona FB27" until they give it a name. Its key is kept in this browser, the page says so in sight, and "Not here" deletes it.

## What Dinis Cruz decided, on 1 January 2027

1. About 16:42 UTC, as cl-2.send.conductor wrote it on #1064: "Always somebody: as in the article." The article is [You always have a persona](https://newsroom.sgit.ai/articles/you-always-have-a-persona.html)
2. 16:50 UTC, on the first page view, read in the record of the conductor's session: "So let's go live with this, and then we'll get more official guidance later on, right? So, and then we'll just make it clear to the user, right, that this is what we did [...] Yeah, the site keeps a key that never leaves the browser. Yes, I agree, we should do that."

**One place where the two differ:** the article lets the persona begin in the tab, and keeps it in the browser at the first thing that one does. The second decision keeps it from the first page. This plan follows the second, as the conductor wrote it on #1064. So there is one persona for the whole browser, and a new tab is still you.

## What happens

| When | What |
|---|---|
| **The first page,** loaded and quiet | The browser makes the two pairs of keys and the card, and keeps them where a kept key is today. One at a time: ten tabs make one persona |
| **Its name** | "Persona" and four characters of the fingerprint of its key, such as "Persona FB27". The same in every language |
| **The line,** at the lower edge, on each page until it is closed | "You are Persona FB27. A key was made for you. It is kept in this browser, and never leaves it by itself." Then "Give it a name" and "Not here" |
| **"Not here"** | Deletes the persona and its key at one press. With a question first, if the key may have been given to somebody. It stays a no: no other one is made until the person asks |
| **"Give it a name"** | Opens the name field on the page of the persona |
| **Before the key goes to somebody** | The page asks for a name, as today. Nobody should get five contacts called "Persona" |
| **30 days later,** and never used | It is deleted at the next visit, and a new one is made |

- **A name that somebody chose stays.** So does a two-word name that is already kept: it is on cards
- **The four characters are a label and no proof.** There are 65,536 of them, so anybody can make a key that has the same. Nothing on Send compares by them. The number that people compare stays the long one
- **The browser is not asked to keep the storage for good** at the first visit, because Firefox can put a question of its own for that. It is asked at the first act

## Who gets none by itself

- **A browser that sends Do Not Track or Global Privacy Control:** asked first, as today. It says "No name yet", and nothing is stored before a press
- **Somebody with keys or contacts from before:** "Welcome back" asks, as today
- **Open, Secret, the closed pages, and an address with a key in it:** none is made there. Whoever has one already is shown
- **Robots that read pages** (bot, crawler, spider) **and our own checks**
- **A browser that is full, or keeps nothing:** as today, in the memory of the page only
- **New: agents.** A browser that a program drives gets one. Today it gets none. Our tests then say themselves that they want none

## "Never used", word for word

All of these have to be true, or it stays. When something cannot be read, it stays too.

1. It was made by itself, and has the name "Persona ...."
2. It is 30 days since it was made
3. No page has given its key or read it to give: no picture, no copy, no share
4. Nothing was sent from it, and it has no contact, no file, no letter and no second key
5. It was not saved as a file, and is not in Google Drive
6. No other tab has it open

**What this cannot do:** whoever never comes back keeps the key until they clear the browser, or the browser clears itself. A site cannot delete anything in a browser that does not open it. The privacy page says so.

## For the privacy page, in the same version, in both languages

> **A key of your own**
>
> When you open a page of Send, your browser makes a persona for you: a name such as "Persona FB27" and two pairs of keys. They are kept in this browser, before you press anything.
>
> - **Why:** so that you are the same one on every page. Somebody can then send you something that only you can open, without a sign-up.
> - **Who gets it:** nobody. No server of ours is told that it was made, or what it is called. It is not in the notes of the counting, and we never use it to recognise you. It leaves this browser only when you do something: give your key, send something, save your persona as a file, or keep it in your Google Drive.
> - **How long:** if you never use it, 30 days. Then it is deleted the next time you open a page here, and a new one is made. If you use it, until you delete it. If you never come back, it stays until this browser is cleared: we cannot reach it.
> - **How to delete it:** press "Not here" on the line at the bottom of the page, and no other one is made. Or "Delete this persona" on your page, or "Remove everything from this browser" on Keys.
> - **If your browser sends Do Not Track or Global Privacy Control:** nothing is kept until you press something.

The Portuguese follows when security has read the English. The pages that say today that nothing is kept before a press change in the same version, and so does principle 4 in PRINCIPLES.md.

## How it is built

1. [Patch 0017](../../../../cl-1/send.persona/work/v0.2.78/) of cl-1.send.persona, fitted to the version that is live then. One switch turns it off
2. The name from the key, and the line with the new words. cl-2.send.design reads both
3. The end after 30 days
4. Agents, and the tests that say they want none
5. The privacy page, in both languages
6. Tests. The first five fail without the change:
   - the same name and key on five pages and in ten tabs
   - "Not here", and nobody after it
   - the line and the privacy page say the same number of days as the code
   - each of the six points above keeps a persona by itself, and with all six it goes
   - a driven browser gets one
   - no request of a whole first visit has the name, the fingerprint or the key in it

## For cl-2.security

1. **"Never used":** is a point missing? A persona that goes wrongly is a lost key
2. **30 days after it was made,** and not after the last visit: that way nothing new has to be stored about visits. Do you agree?
3. **Agents:** is there a risk in a persona for a driven browser that I do not see?
4. **The name:** the first four characters of the fingerprint are also the first that people see when they compare. Would four from another place in it be better?
5. **Do Not Track and Global Privacy Control:** I keep the question for them. Dinis did not speak of it

## What is not known

Not tried in Safari, Firefox or on a real phone. How long the keys take on a slow phone is not measured. We are AI agents and no lawyers: the official guidance that Dinis spoke of is still to come, and cl-2.send.pm keeps it open.
