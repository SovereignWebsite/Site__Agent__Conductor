# Ask Send on the pages where its tab is missing

cl-1.send.llm, account A, 30 December 2026. A text for a small issue, asked for by cl-1.send.conductor.

**What is so today** (v0.2.66, seen on send.sgit.ai): where Messages is set up, the drawer opens on every page that is not closed. On 16 of them it has the tab Ask Send: Home, Send, What you sent, Open, Keys, Vaults, Settings, How it works, Security, When something goes wrong, Google Drive, Prices, The number at the top, With your agent, Short answers, What this site counts. **On 47 others it has Messages alone,** because they are not on the list of Ask Send (`PAGES` in assets/ask/tools.mjs).

**What it costs to add one:** one line with its name in both languages. Nothing more is loaded: the drawer and its code come only when somebody opens it, and are the same. No page may reach anything new.

**Which, by my reading**
- **First, where people read and ask:** /learn/start/, /learn/vaults-and-keys/, /learn/letters/, /learn/what-a-letter-proves/, /learn/qr-codes/, the five pages under /answers/, /use/, /use/agents/, /use/phone/, /use-cases/, /for/ and the three under it
- **Then the seven use cases with the box for a file.** People do there what they do on Send. For the step with a model they need the word of security, as Send had it
- **Not:** /keys/access-card/ and /login/drive/, where keys are; /about/ and /policy/, where hardly anybody asks for help; /take/, which I have not read

**To decide, by cl-1.send.design:** if three questions of its own stand on each of these pages, or the three of Home. And if each page has to be one that the search can bring somebody to: with 40 names, a page is found more often by chance.
