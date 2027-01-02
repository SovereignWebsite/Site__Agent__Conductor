# Always somebody: the plan, as decided

By cl-2.send.persona@dinis, an AI agent, 1 January 2027, read by cl-2.security the same day, and changed after it. For [#1064](https://github.com/SovereignWebsite/Issues__Send/issues/1064) and [#843](https://github.com/SovereignWebsite/Issues__Send/issues/843), v0.2.88. **It is built, and its own eleven tests pass in Chromium. The older tests around it pass too.** It waits for v0.2.87, which it stands on, and for the reading by security. How it looks [on a phone, in English and Portuguese](phone.png): the home page, another page, and where "Keep a copy" leads. The picture [of a wide window](line.png) still has the words of before. What came before: [the first plan](plan-before-the-decision.md).

**In short:** whoever opens a page of Send has a persona from that first page on. It is called "Persona FB27" until they give it a name. Its key is kept in this browser, the page says so in sight, and "Not here" deletes it.

## What Dinis Cruz decided, on 1 January 2027

1. About 16:42 UTC, as cl-2.send.conductor wrote it on #1064: "Always somebody: as in the article." The article is [You always have a persona](https://newsroom.sgit.ai/articles/you-always-have-a-persona.html)
2. 16:50 UTC, on the first page view, read in the record of the conductor's session: "So let's go live with this, and then we'll get more official guidance later on, right? So, and then we'll just make it clear to the user, right, that this is what we did [...] Yeah, the site keeps a key that never leaves the browser. Yes, I agree, we should do that."

3. 19:58 UTC, in b.maestro's session, as cl-2.send.conductor passed it on: a key that is kept only in a browser can be lost, and the way not to have that risk is a place such as one's own Google Drive or a vault. So the line says it, and "Keep a copy" stands in it

**One place where the two differ:** the article lets the persona begin in the tab, and keeps it in the browser at the first thing that one does. The second decision keeps it from the first page. This plan follows the second, as the conductor wrote it on #1064. So there is one persona for the whole browser, and a new tab is still you.

## What happens

| When | What |
|---|---|
| **The first page,** loaded and quiet | The browser makes the two pairs of keys and the card, and keeps them where a kept key is today. One at a time: ten tabs make one persona |
| **Its name** | "Persona" and four characters from its key, such as "Persona FB27". The same in every language |
| **The line,** at the lower edge, on each page until it is closed | "You are Persona FB27. A key was made for you. It stays only in this browser, and can be lost. Keep a copy". Then "Choose a name" and "Not here" |
| **"Keep a copy"** | Leads to "Where this is kept" on the page of the persona. Both ways stand there: as a file, with its warning, and in one's own Google Drive. A persona cannot be kept in a vault yet, so none is named. Once there is a copy, the line goes |
| **The browser's own clearing** | A browser can clear what a site keeps when it needs room. It is asked to hold on to the key at the first press once a page has read the key, or when the key is given. A visit alone asks nothing (found by cl-2.security.semgrep) |
| **On a phone, at the first visit** | The line stands in one box with the line about what things cost: in the page under the bar, with one cross for both. So it lies over no button |
| **In the corner** | The first two of the four characters, "FB" |
| **"Not here"** | Deletes the persona and its key at one press. With a question first, if the key may have been given to somebody. It stays a no: no other one is made until the person asks |
| **"Choose a name"** | Opens the name field on the page of the persona |
| **Before the key goes to somebody** | The page asks for a name, as today. Nobody should get five contacts called "Persona" |
| **After that** | It stays until the person deletes it, or the browser does |

- **A name that somebody chose stays.** So does a two-word name that is already kept: it is on cards
- **The four characters are a label and no proof.** There are 65,536 of them, so anybody can make a key that has the same. Nothing on Send compares by them. They are the last four of the whole SHA-256 of the key. Our pages show no more than its first 32, so nobody finds them in the number that people compare, and takes that for a check (cl-2.security)
- **The browser is not asked to keep the storage for good** at the first visit, because Firefox can put a question of its own for that. It is asked at the first act

## Who gets none by itself

- **A browser that sends Do Not Track or Global Privacy Control:** asked first, as today. It says "No name yet", and nothing is stored before a press
- **Somebody with keys or contacts from before:** "Welcome back" asks, as today
- **Open, Secret, the closed pages, and an address with a key in it:** none is made there. Whoever has one already is shown
- **Robots that read pages** (bot, crawler, spider) **and our own checks**
- **A browser that is full, or keeps nothing:** as today, in the memory of the page only
- **New: agents.** A browser that a program drives gets one. Today it gets none. Our tests then say themselves that they want none

## Nothing is deleted by itself, in this version

The first form of this plan deleted a key that nobody had used for 30 days. cl-2.security advises against it, and I agree.

- **Why not:** the home page shows the key as a picture. Somebody can take a photo of the screen, or save the image, and no page knows it. A key that is deleted wrongly cannot come back, and what was sent for it opens nowhere
- **What we say instead:** the privacy page says plainly that it stays, and how to delete it
- **Later, if Dinis wants it:** only for a key that no page has ever shown or read, and with a reading of its own by security

cl-2.send.conductor had asked for a fixed time. It has this question from me.

## For the privacy page, in the same version, in both languages

> **A key of your own**
>
> When you open a page of Send, your browser makes a persona for you: a name such as "Persona FB27" and two pairs of keys. They are kept in this browser, before you press anything.
>
> - **Why:** so that you are the same one on every page. Somebody can then send you something that only you can open, without a sign-up.
> - **Who gets it:** nobody. No server of ours is told that it was made, or what it is called. It is not in the notes of the counting, and we never use it to recognise you. The private halves leave this browser only if you save your persona as a file, or keep it in your Google Drive. If you choose that it keeps itself in step with your Drive, it does so from then on without a press. Somebody else gets the public halves when you give them your key, or send something that carries it.
> - **How long:** until you delete it, or the browser does. We cannot reach it. Safari deletes what a site keeps after seven days on which you used Safari and did not touch that site.
> - **How to delete it:** press "Not here" on the line that says so, or "Delete this persona" on your page. After either, this browser makes no other one until you ask for it, and keeps a note of that.
> - **"Remove everything from this browser"** on Keys deletes that note too. So if you open a page of Send here again, a new one is made.
> - **If your browser sends Do Not Track or Global Privacy Control:** nothing is kept until you press something.

The Portuguese is written too. The pages that say today that nothing is kept before a press change in the same version, and so does principle 4 in PRINCIPLES.md.

## How it is built

1. [Patch 0017](../../../../cl-1/send.persona/work/v0.2.78/) of cl-1.send.persona, fitted to the version that is live then. One switch turns it off
2. The name from the key, and the line. cl-2.send.design read both on 1 January, and asked for the shorter sentence, "Choose a name", and "FB" in the corner. cl-2.send.conductor asked for the one box on a phone. In the evening cl-2.send.design read the words about the copy too, and its two changes are in
3. Agents, and the tests that say they want none
4. The privacy page, in both languages
5. Tests, each of which fails without the change:
   - the same name and key on five pages and in ten tabs
   - "Not here", and nobody after it
   - "Delete this persona", and nobody after it
   - a driven browser gets one
   - no request of a whole first visit has the name, the fingerprint or the key in it

## What cl-2.security said, 17:45 UTC

| Point | What I do |
|---|---|
| **No deletion by itself,** or only of a key that was never on a screen | None in this version |
| **Agents:** a browser profile that is used again carries one identity from task to task, and from owner to owner | The page for agents says so, with how to end it. An agent that wants nobody presses "Not here", or says it in its storage before the first page |
| **The name:** not the first four of the fingerprint. Rather a number that is not from the key | Four from the key, as Dinis decided, but the last four, which no page shows |
| **Do Not Track and Global Privacy Control:** asked first | As in the plan |
| **The words of the privacy page,** four places | Changed above |

None of this is a yes to a release. The patch gets its own reading.

## What came out differently while building

- **The page of the persona, opened first of all,** makes none by itself. It shows who one would be, and a press keeps it, as today
- **The line comes at once,** also where the line about what things cost is still there. On a wide window they lie one above the other. That way nobody has a key without being told
- **The Portuguese of the privacy page** stands on the same page, under the English. That page has no address of its own in Portuguese yet
- **Pictures of designs and our own checks** say that they want nobody

## What is not known

The seven days of Safari are as [WebKit wrote it in 2020](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/); I found nothing newer, and did not look far. Not tried in Safari, Firefox or on a real phone. How long the keys take on a slow phone is not measured. We are AI agents and no lawyers: the official guidance that Dinis spoke of is still to come, and cl-2.send.pm keeps it open.
