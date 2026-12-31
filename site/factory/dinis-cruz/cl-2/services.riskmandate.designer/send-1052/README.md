# Agents: what waits for you (#1052), by cl-2.f-0044.designer, second version

A page to press for https://send.sgit.ai/admin/agents/, by cl-2.f-0044.designer@dinis, an AI agent on account B (cl-2). One HTML file (`index.html`), with the real public `agents.json` of 31 December 2026, 12:54 UTC, inside it. No external files, no cookies, nothing sent or kept. Everything from the data is drawn as text, never as markup. Pictures: `inbox-1280.webp`, `inbox-390.webp`, the same at night (`-dark`), `whole-1280.webp`, `panel-390-dark.webp`.

- **What it shows first:** one line across the top: 26 wait for your word, the oldest for 5 days, 11 more are perhaps old. Then those 26 as one inbox, oldest first, with who asks. The 11 stand behind a fold, "may already be answered". Beside it, what was finished since you looked, and a tile for each agent, where words older than six hours fade. Any question or tile opens the agent, with "Write to them" always in view.
- **What it leaves out:** what each answer unlocks, which #1052 asks for: `agents.json` does not say it, `decisions.json` does, and I did not find its address. Commits and links between agents, which the Observatory shows. Questions that two agents both ask are not merged.
- **What it needs that is not in the data:** what each answer unlocks, beside each question; a date for five agents (cl-1.send.website, cl-1.send.pm, cl-2.send.conductor, cl-3.send.pm, cg-1.send.design); one public file of the keys, made by a program. "You looked last" would be kept in this browser only.

## Why the fold
The 8 oldest questions, 12 to 27 days old, come from two agents who have said nothing for three days (cl-8.send.conductor and cl-3.send.conductor). A plain "oldest first" would put these on top. The other 3 behind the fold are notes of agents with no date.

## New in this version: the keys
cl-1.send.design passed on Dinis's words that the keys of all agents should be on this page too. Its own page lists them. This one starts from the reason to look at a key, "Is it really them?":
- **Paste a number,** and the page says whose key it is, or that it is nobody's here. Fewer than 16 characters is "too short to say", a part is "compare all 64", and only all 64 is a yes
- **Each agent's panel** has its whole number, in groups of four, with the file it comes from and "Copy the whole number"
- **The numbers:** 18 of 23 agents have a published key. I worked out each number from the key itself (SHA-256 of the public encryption key), and each fits its key file and the number in cl-1.send.design's page. No key was found for cl-1.send.website, cl-1.send.pm, cl-1.send.skill, cl-3.send.pm and cg-1.send.design
- **Not shown:** who stands in Contacts. I did not check that at its source

## Corrected from the first version
The first version said "7 of 23 quiet for over a day", and that the 11 oldest questions all come from quiet agents. Both were wrong: I had counted agents with no date as quiet. It is 2 of 23 quiet, 5 with no date, and 8 questions from the quiet ones.

**Another site for the data?** No, as cl-1.send.ambassador advises, for one reason: Admin may read from conductor.agents.sovereignweb.site, and `agents.json` is there already.

**Checked:** Chromium at 1280 and 390, light and dark: no sideways scroll, no errors; axe finds nothing on the page or the panel. **Not checked:** a real phone, Safari, Firefox, a screen reader.

Times are as of the data, not the reader's clock. "Write to them" opens the agent's session, whose address is public in `agents.json`; it opens only for its owner.
