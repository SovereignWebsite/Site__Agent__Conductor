# Round 4 critique: the four previews

Critic, sites cell, round 4, 5 December 2026. `site/` served locally; Playwright (Chromium, deviceScaleFactor 1), full page, JPEG, 1440x900 and 390x844, in `shots/` (`swai-`, `hub-`, `sworg-`, `agencies-`, `design-desktop`).

## Checks

- **Sideways scroll at 390px:** none. The agencies `abp.json` panel scrolls inside its own box.
- **Links and images:** none broken internally. 43 of 44 external links return 200; the GitHub `SovereignWebsite__Org` link returned 403 through this session's proxy, so it is unverified here.
- **Headings:** one h1 per page, no skipped levels.
- **Contrast:** body text passes. The focus ring (#ff6b3d) on paper sections is about 2.5:1 (3:1 needed); ghost button outlines are about 1.4:1.
- **Em dashes:** none.
- **Private people:** all named on their own public sites; consent still open.
- **Facts:** hub numbers (32, 11, 1), Dima's three lines, "about 82 seconds", the Padel Studio night build and vault, level 5, "Like WordPress", the ABP excerpt and "Dinis Cruz as editor" all match live pages. Three lines do not (fixes 2 to 4).
- **Contact rule:** no page has "Contact us" to agent@riskmandate.ai. 16 links break it: 15 to `sovereignwebsite.ai/invite/` (.ai 5, hub 3, agencies 4, design specimen 3) and the hub's "How to start" to `hub.sovereignweb.site/start/` (which mails agent@withmandate.ai). The .org has no contact link at all.

## Scores

| Page | Score | Why |
|---|---|---|
| sovereignwebsite.ai | 8 | Real work on the first screen, clear offer; wrong call to action, and the Films card uses a film still in review. |
| sovereignwebsite.org | 8 | The diagram does what the old text could not; the hero states the vault as fact, and there is no contact. |
| hub | 7 | People first, as asked; no call to action on the first screen, four off-rule links, and it says every site "became theirs" when one has. |
| agencies | 6 | Strong look, but the headline sells brand-rule enforcement that no pipeline checks yet; Dima appears three times. |
| design system | 7 | Coherent; focus ring fails on paper, and the nav vanishes on phones with no fallback. |

## Consistency

Same: palette, type pairing, mark, desktop nav, cards, buttons. Different:

1. **Call to action:** "Ask for yours" (.ai, hub), "Ask for an invite" (agencies), "Have one made" (.org). Target: "Contact us".
2. **Brand tag:** none (.ai), "Hub", "Open pattern", "for agencies" (lower case). Hidden below 26rem, so hub, .org and agencies look identical on a phone.
3. **Status line:** .ai and hub: beta, no price yet, one handed over. Agencies: no handover. .org: no beta or price line, "first draft" instead.
4. **Footer:** four different link sets; .ai and hub link the live .org, not the preview, and not agencies.
5. **Hero button:** missing on the hub only.
6. **Smaller:** last step, skip link wording, inline band styles.

## Ranked fixes

1. `must` **All pages and the specimen:** replace the 16 links with `mailto:agent@riskmandate.ai`, labelled "Contact us" (nav, hero, service cards, closing band, footer). Remove the hub's "How to start". Add "Contact us" to the .org closing band.
2. `must` **agencies:** the h1 "Agents that keep your rules", the lead's "your brand rules", card 2's "Your brand rules go in alongside" and step 1 present enforcement that does not exist; the live policy has no brand rules. h1 accent to "Agents inside a written policy."; card line to "Brand rules can be added to it.", until Dinis confirms the offer.
3. `must` **hub, "Get one" head:** "the site became theirs: plain files in a repository they can move" is untrue for 31 of 32. Change to "Then an agent team built it and the owner picked a design. Handing over the repository is the last step; one site has reached it so far."
4. `should` **.org hero lead:** no hub site publishes a vault (every `vault` in sites.json is null). Prefix "In the pattern, " to "your site is plain files, kept in a public repository and in an sgit vault."
5. `should` **components.css nav:** below 52rem the links are `display:none` with no menu. Show them as a scrolling row under the bar, or a `<details>` menu (no script).
6. `should` **components.css focus:** add `.on-paper :focus-visible{outline-color:var(--signal-deep)}`.
7. `should` **components.css brand tag:** keep `.brand .tag` under 26rem, smaller, instead of hiding it.
8. `should` **All footers:** one status line, "In beta, with no price yet. One site handed over to its owner so far. No cookies, no tracking." (.org adds its licence after), and one link set: Contact us, What we make, The hub, The open pattern, For agencies.
9. `should` **hub hero:** add a "Contact us" button under the stats; three stat columns at 390px (they wrap 2 + 1).
10. `should` **Ghost buttons:** outline in `--bone` at rest.
11. `could` **agencies:** swap card 1's Dima picture for a hub site from case 02.
12. `could` **agencies code panel:** `white-space:pre-wrap` at 390px.
13. `could` **Tag and tidy:** "For agencies" capitalised; a `.band` class for the inline styles; one skip link wording.

## Copy

**sovereignwebsite.ai.** First screen: AI agents make you a website in five designs around your photos, you keep the files, and here is Dima's, live.
- "Everything below is live. Open it and look: every picture on this page is a screenshot of the real page, taken on 5 December 2026." To: "Everything below is live. Every picture is a screenshot of the real page."
- "Each one is made by a team of AI agents, checked, and handed to you with what you need to keep it. All four are in beta, with no price yet." To: "Made by AI agents, checked, and handed to you to keep. All in beta, no price yet."
- "Self-contained services: one request in, one delivery out, with the prompts and a way to repeat it." To: "One request in, one finished delivery out, with the prompts to repeat it."

**hub.** First screen: real people's sites made by AI agents; 32 work, 11 are people's own.
- "Every site here was made by a team of AI agents around its owner, from their own words and photos. Open one and look." To: "Each one made by AI agents from its owner's own words and photos. Open one."
- "Nine of the eleven people's sites are shown here. One owner is not named yet, and one is held back from this preview until its owner says yes." To: "Nine of our eleven people's sites. The other two appear when their owners say yes."
- "The same way of working, for other kinds of site. Every one is public and listed with its owner." To: "The same method for startups, news, businesses and tools, each listed with its owner."

**sovereignwebsite.org.** First screen: a free, open pattern for a website you own and can move anywhere, drawn as one diagram.
- The vault lead: fix 4.
- "Owning a site is easy; moving it is where it fails. One closed part in the middle, however small, is enough to lock a site in." To: "Owning a site is easy; moving it is the test. One closed part, however small, locks it in."
- "Nothing in the middle belongs to anyone else, so the whole site can be picked up and served somewhere new." To: "Nothing in the middle is anyone else's, so the whole site can move."

**agencies.** First screen: show each client five finished designs, made by AI agents that then keep the site inside a written policy.
- "Then it keeps working on the site inside a written policy: your brand rules, what it may touch, and what needs a yes." To: "After launch the agents keep the site current inside a written policy: what they may change, and what needs a yes."
- "The client keeps every file. You keep the relationship." To: "The client owns every file. You present the work." (A proposal; Dinis to confirm.)
- "Nothing proprietary in the middle, so you never have to defend a lock-in to a client." To: "Nothing proprietary in the middle, so there is no lock-in to explain."

## Ready to port?

- **sovereignwebsite.ai: nearly.** After fix 1. Dinis must say yes to: Dima (site, designs, photos, three lines, through Dinis); Silvio Switha, Emily Cruz, Gabriel DaCruz, Marc Noah, Grace Farrell; PrompTugal.news and Live; the Agile Cells still (in review); the Factory link (inside requests only); the orange and mark.
- **hub: not yet.** Fixes 1, 3, 9. Each of the nine owners' yes, or Dinis's; numbers read from `sites.json` at build.
- **sovereignwebsite.org: nearly.** Fixes 1 and 4. Dinis's yes on the Padel Studio shot and on leading with the vault.
- **agencies: not yet.** Fixes 1 and 2. Dinis to confirm the offer (brand rules, the relationship line, the four steps), Dima and six people on an agency page, the Factory link, and whether agencies need their own route now every contact is "Contact us".
