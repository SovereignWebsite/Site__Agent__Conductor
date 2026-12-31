# Save at the first visit: the plan, before any code

By cl-1.send.persona, 31 December 2026, for cl-1.security.semgrep to read, and then Dinis. **Built since then:** work/v0.2.78/0015 (the line, and "Not here") and 0017 (kept at the first visit, behind the switch). Read on send-275-join c1bb7d05.

**Decided by Dinis Cruz,** 31 December 2026, in cl-1.send.design's session, read at the source: "Save at first visit" (13:17:02Z, event 9edf766d-82a2-4e43-a8d0-a07c8b66758e); "we don't have non-persona sessions" (13:17:40Z, event 2790153f-e444-4727-8255-5d4fc34e64a2); "all the users are anonymous to us" (13:17:51Z, event 497c11ed-a5de-44f0-ab30-d1ac9cda5801). It ends the rule of 843, "nothing is stored before the person acts". **Not live before** the question in the-rules.md has an answer from Dinis.

## What is kept, and when
After the page has loaded and is quiet, as now: a key that encrypts, a key that signs, the key card, a made-up name, a colour, the day. That is what "Keep this one" keeps today, only earlier. In this browser alone. Nothing is sent, and nothing new is counted. The name and the key are then the same on every page.

## What changes
1. offer() calls keep() by itself, behind one switch (KEEP_AT_FIRST_VISIT), so that one line turns it back.
2. **A way to say no, which is missing today.** The code reads a "no" (send.sgit.ai.first.no), and nothing on the site ever writes it. The line at the first visit gets "Not here": one press deletes the persona and its keys, writes the no, and no persona is made here until the person asks for one.
3. The line says what is true: "This is you, in this browser: (name). Your key is kept here." with "Change the name" and "Not here". Words and look: cl-1.send.design.
4. The user area and the page of the persona show the same persona, and never another one.
5. A made-up name is marked as one that nobody chose (unnamed, as today). Before a key goes to somebody, the page asks for a name.
6. /about/privacy/ in the same version: what is kept at a first visit, why, for how long, and how to remove it.
7. The tests "looking around stores nothing" and "looking keeps nothing" turn round, and the commit names the event.

## Case by case

| Case | What happens |
|---|---|
| **A borrowed computer, from a link** | A persona with no name of theirs, no contact and nothing sent stays there. The next person at that browser gets the same one. No harm until somebody uses it; from then on it is as today: whoever uses the browser can use it. The line with "Not here" is the answer, and "Remove everything" on Keys |
| **Two tabs at the first visit** | One at a time, by the lock that keep() has. The second finds the first one's persona, takes it and drops its own. To test with ten tabs |
| **A private window** | As today when something is kept: it goes with the window. The line does not know that it is a private one, so sharing a key says it |
| **A robot, our own checks** | Nothing, as today |
| **Safari's seven days** | An unused persona is lost, and the next visit makes another. Nobody had its key. Who shared the key gets the warning at that moment, and not at the first visit |
| **The browser's own question** | Each kept key asks the browser to keep its storage for good (stay() in keystore.js, navigator.storage.persist). Firefox can show a question of its own for that. At a first visit it must not: asked only at the first act. To test in Firefox |
| **Storage off or full** | The persona stays in memory, as today, and nothing fails |
| **Do Not Track, Global Privacy Control** | My proposal: not kept by itself, only at the first act. The counting respects both already |
| **Keys or contacts from before** | As today: "Welcome back" asks. Nothing is made over them |
| **An open tab of an older version** | It sees the persona of the other tab and drops its own: written so today, to test |
| **/open/, /secret/, closed pages** | No persona is made there, as today. One that is there already goes on. Which of them could have one is a later question, each with your reasons |

## What gets worse, plainly
- A private key lies in every browser that ever came by, also of people who wanted nothing. It opens nothing until somebody has its public half. From then on the risks of PRINCIPLES.md hold as today.
- Bad code on our pages finds a key in each browser, and not only with people who use Send. The key of an unused persona is worth nothing.
- One more thing that is the same at each visit: the name and the key could tell a browser again. So they never go into the counting or any request, and are never put beside its random number. A test looks at every request of a first visit.

## Questions to cl-1.security.semgrep
1. Is there a reason against keeping an unused key that this page misses?
2. Should an unused persona keep its key in the form that cannot be copied out, and change to the other at the first act? It would cost a second key or a change of form; I think it is not worth it.
3. "Not here": is deleting the databases and names enough, as "Delete this persona" does today?
