# Round 1 audit: our own sites

Critic, sites cell, round 1. Checked 5 December 2026 with Playwright (Chromium, deviceScaleFactor 1), desktop 1440x900 and mobile 390x844. Every site loaded (HTTP 200); no local fallback was needed. Screenshots are in `/tmp/claude-0/s/850955250409/scratchpad/round1/shots/` (`<site>-desktop.png` above the fold, `<site>-full.png` full page, `<site>-mobile.png`). No page scrolled sideways on mobile.

## The short version

The owner is right. Our best work is visual, specific and confident (Dima's site, Sarah Cruz's site, the people grid on the hub). Our own sites are text, process and disclaimers. A buyer arriving at any of them sees a document about how we work, not the work.

Five patterns run through all five sites:

1. **No real work above the fold anywhere.** sovereignwebsite.ai shows a headline on an empty peach gradient; the .org is a wall of text; the hub leads with five unreadable thumbnails of a used-car checklist; the Factory and Agencies have no images at all (0 `<img>` on the Factory home, its examples page and the Agencies home).
2. **Five brands, not one.** Terracotta and serif (.ai), green and Inter (.org), black, yellow and browser-blue links (hub), orange with no header or logo (Factory), plain green template (Agencies). The names change too: "Sovereign Agentic Website", "SovereignWebsite.org", "Sovereign Website Hub", "Sovereign Web", "Agencies".
3. **Disclaimers outrank the offer.** "You cannot buy anything on this site today", "does not exist yet", "first draft", "BETA", "No price yet", "takes requests from inside Sovereign Web only", "What this site does not claim". Honesty is right; putting it in the first screen and in every section reads as "not open for business".
4. **Calls to action go nowhere a buyer expects.** "I want one" and "Ask for yours" sit next to a notice saying nothing can be bought; the Factory says outside requests "will open later"; Agencies has no call to action for an agency at all.
5. **Navigation overload.** sovereignwebsite.ai has two nav bars with 19 links before the headline (wrapping to 4 rows on mobile, about 220px of the 844px screen); the hub has 9 family links plus a design switcher; the shared cell template has an overlapping header (below).

## Per site

### 1. sovereignwebsite.ai (the commercial home)

Shots: `swai-desktop.png`, `swai-full.png`, `swai-mobile.png`, `swai-pricing-*.png`, `swai-examples-*.png`.

**What it is trying to say:** an AI team builds you a website you own and can move; pay once, no subscription.

**First impression in 5 seconds:** a tasteful but empty page. Big serif headline "Your website. Yours to keep.", a peach gradient filling the right half, two buttons, and a band of 19 navigation links. Nothing shows that we have ever built a site.

**Top 5 problems**

1. *Imagery:* the right half of the hero is blank gradient. The only picture on the page is a flat illustration of a fictional potter ("Mara Quill ... is not a real person"), so the first proof a visitor sees is labelled fake.
2. *Proof:* the "Real sites" section is four text-only cards (London Agentics Foundation, Startup grants, Whois, a book page). None of the people sites on the hub, Dima or Sarah Cruz appear anywhere on this site (a search of the source finds no link to them).
3. *Trust and call to action contradict each other:* Prices shows £0 / £50 / £500 with "Ask for yours" buttons directly under "You cannot buy anything on this site today. The hosted service under this name does not exist yet." Then a Kickstarter plan with three more tiers (£50 / £500 / £1,000) that "is a plan". A buyer cannot tell what is for sale.
4. *Navigation:* family bar (8 links) plus site bar (11 links) plus EN/PT, all at the same small weight. On mobile they take the first quarter of the screen. "Maturity model", "Open pattern", "Trust" and "Moving your site" are reader topics, not buyer paths.
5. *Copy and hierarchy:* below the hero, every section is the same weight (serif H2, grey paragraph, card list) for 5,600px: designs, real sites, promises, renting, maturity levels 0 to 5, "What it is built on" (AgentiCCells, RiskMandate, SGit), "What this site does not claim". The stack diagram and maturity model belong on the .org, not on the sales page.

**Real material that should be here:** a hero with two or three real people's sites as large screenshots (Sarah Cruz's wine labels, Dima's floodlit "DIMA" page, an artist site from the hub grid, each already public and listed on the hub); the hub's "The people so far" grid in place of the text-only "Real sites"; Dima's animated padel court as an example of what "beyond a template" means; the five-designs switcher shown on a real site (Sarah Cruz and Dima both have "Choose a design") rather than the fictional potter.

**Severity: 7/10.** Clean and well set, which makes it look the most finished, but it sells nothing visually and confuses on price.

### 2. sovereignwebsite.org (principles and open pattern)

Shots: `sworg-desktop.png`, `sworg-full.png`, `sworg-mobile.png`, `sworg-getstarted-*.png`.

**What it is trying to say:** a definition: a sovereign website is one you own and can move; seven principles, a 0 to 5 maturity model, and an open pattern anyone can use.

**First impression in 5 seconds:** a policy document. A narrow column of grey text, green underlined links, a "PROPOSED PRINCIPLES · FIRST DRAFT" label, no picture, no diagram.

**Top 5 problems**

1. *Imagery:* none. A maturity ladder 0 to 5 and a six-part pattern are ideal for a diagram; both are bullet lists or beige boxes.
2. *Hierarchy:* the intro paragraph is larger than the heading it explains is worth; then two more paragraphs before the first section. The only button ("Test a site against the principles") is 3,300px down.
3. *Trust:* "Proposed, first draft", "does not exist yet" (twice), "is not running yet", and a closing "What this does not claim" list of five negatives. The .org should be the authority; it reads as a draft.
4. *Duplication:* the maturity model and "Where is your website, from 0 to 5?" appear here and again on the .ai home, with different visual treatment.
5. *Mobile:* the family bar plus site nav take about 210px before the label; the hero is four lines of 20px grey text, then more text. No visual break for about four screens.

**Real material that should be here:** an example site at each maturity level, using our own (the .ai Examples page already rates our sites at level 4); a diagram of the six-part pattern drawn from a real repository (Dima's or Sarah Cruz's repository, which the pages already link as "a repository you control"); one before and after of a site moved between hosts, if one exists (I did not find one; do not invent it).

**Severity: 6/10.** It is meant to be a reference, so plainness is less fatal, but it should look like a standard, not a draft.

### 3. hub.sovereignweb.site (the hub)

Shots: `hub-desktop.png`, `hub-full.png`, `hub-mobile.png`, `hub-gallery-*.png`, `hub-directory-*.png`.

**What it is trying to say:** your own website, made by an agent team in five designs; here are the 32 sites working and the people who own them.

**First impression in 5 seconds:** "an amateur website" is fair. A huge black headline, then five tiny thumbnails of a used-car checklist (text unreadable at about 240px wide), a yellow button with a thick black border, and default blue underlined links ("Can it do X? Look it up", "Find any site or agent"). It looks like an internal dashboard.

**Top 5 problems**

1. *Wrong hero subject:* the first image a visitor sees is "Car buyer, one of our own tools". The hub's strongest material, real people's sites (Emily Cruz, Sarah Cruz, Grace Farrell, Silvio Switha and others), is 2,600px down.
2. *Typography and colour:* browser-default blue links mixed with black, yellow and grey; heavy 3px rules; bold black boxes on everything. No consistent link or button style; it looks unstyled rather than brutalist on purpose.
3. *Layout:* the "How you get one" five-step track squeezes site screenshots into narrow columns with "Show all 7 at this step" toggles; the comparison table (Wix, Squarespace, WordPress.com, Fliplet) is dense, small and placed before any of our own work.
4. *Empty lead card:* "The people so far" opens with a blank white card, "The first handed-over site (owner not named yet)", in the top-left slot, the most valuable position in the grid.
5. *Navigation and identity:* nine family links plus a "Design 1: The Line" switcher in the header. The design switcher on the hub itself (five whole redesigns of the hub) is clever but makes the hub look undecided; the Gallery design (`hub-gallery-desktop.png`) changes typeface and colour entirely with the same weak car-buyer hero.

**Real material that should be here:** lead with the people grid, larger: one row of 3 or 4 full-width real-site screenshots (Sarah Cruz, Dima, Emily Cruz, Silvio Switha are all public and already on this page or in the directory). Use Dima's page as the "five designs" example instead of the car-buyer tool. The directory's own numbers ("110 public sites", "People 17, Tools 26, Agents 33") are good proof and belong high on the home page as a strip.

**Severity: 8/10.** It has the best material of the three, and hides it under the weakest first screen.

### 4. sovereignweb-site.github.io/Site__Factory (the Factory of services)

Shots: `factory-desktop.png`, `factory-full.png`, `factory-mobile.png`, `factory-services-*.png`, `factory-examples-full.png`.

**What it is trying to say:** seven self-contained services (security review, website review, company review, infographic, video, website creation, agent behaviour policies), each delivered as a vault with the prompts and a way to replicate it.

**First impression in 5 seconds:** an unstyled starter page. A row of orange links, a "BETA" tag, a serif "The Factory", seven identical white cards with orange titles, and "No price yet". No brand, no logo, no picture.

**Top 5 problems**

1. *Address:* it is served at a github.io URL with the repository name in it ("/Site__Factory/"), the only one of our selling sites without its own domain. Its share image is an SVG (`assets/card.svg`), which most link previews do not show.
2. *No proof:* seven service cards and not one example deliverable shown. The home lists F-0001 to F-0003 only, although the repository holds F-0004 (partner pitch pack), F-0011 (research briefing) and F-0013 (Audio Genius promotional reel), each with a `card.png`.
3. *Examples page buried as text:* `/examples/` lists real deliverables (PrompTugal.news, the history of Agile film, the Agile Cells film, the padel coach template, Cyber Essentials tool) with zero images. The Video card on the home page says "A short video and variations from a brief" with no frame of any video.
4. *Call to action:* "For now the Factory takes requests from inside Sovereign Web only. Outside requests will open later." The sales page tells buyers they cannot buy.
5. *Copy and identity:* "Sovereign Web" appears nowhere else as a name; the cards look like links but carry no arrow or hover cue; there is no header back to the family of sites, and no footer links.

**Real material that should be here:** the delivery cards that already exist (`deliveries/F-0011/card.png`, `deliveries/F-0013/card.png`); stills from the Agile films and the PrompTugal.news site for the Video and Website creation cards; Dima's site as the website-creation example; an infographic from F-0002 on the Infographic card.

**Severity: 9/10.** The site that should sell the widest range of services shows none of them and says it is closed.

### 5. agencies.services.sovereignweb.site (Agencies)

Shots: `agencies-desktop.png`, `agencies-mobile.png`, `agencies-start-*.png`.

**What it is trying to say:** for agencies, AI agents for their clients that follow brand guidelines, controlled by Agent Behaviour Policies, "with worked examples of agents at work".

**First impression in 5 seconds:** a placeholder. The whole page fits in 900px: a domain name in green capitals, the word "Agencies", two paragraphs, a row of links and a version badge.

**Top 5 problems**

1. *Broken promise:* it says "with worked examples of agents at work" and shows none.
2. *Header bug:* in the top-right corner "v0.1.0: what changed · GitHub" is drawn on top of the "Sovereign Website" family switcher; the two texts overlap and are hard to read (also on mobile). The same overlap appears on the padel-plays and PrompTugal showreel cells, so it is in the shared cell template.
3. *Wrong audience:* the second paragraph and the "Start here" page are written for the owner of this site (connect GitHub, accept invitations, push to `dev`), not for an agency deciding whether to buy.
4. *No call to action, no price, no contact:* the only actions are "Start here", "Use with your AI", "How this site was made", "How this site is governed".
5. *No identity:* the eyebrow is the raw domain name; the template is the same as every agile cell's, so it looks like an internal stub, not a service.

**Real material that should be here:** Sarah Cruz's site (a brand and packaging designer's portfolio built by agents) is the natural agency case; Dima's site shows a brand applied with its own voice; the Factory's Agent Behaviour Policies service and the RiskMandate link explain the "controlled" part. Only cite these as examples of agent-built client sites; do not claim an agency has used the service.

**Severity: 9/10.** Effectively an empty page with a visible layout bug.

## The reference sites, for comparison

Shots: `ref-*-desktop.png`, `ref-*-mobile.png`, `ref-dima-full.png`, `ref-sarah-full.png`.

- **Dima, padel coach** (`ref-dima-*`): the standard to match. Full-bleed photo of the coach under floodlights, a giant lime "DIMA", one clear button ("Message Dima on Instagram"), three bold proof lines ("On court since 2013", "2025 UK iPadel Mixed National Champion", "Accredited in padel and tennis", all from the page itself), a photo wall, an animated court diagram and a 3D court. Strong on mobile too.
- **Sarah Cruz** (`ref-sarah-*`): editorial serif name, a tilted collage of real wine-label work, two clear buttons ("Browse the shelves", "The Chiswick Timeline"). Looks like a paid studio's work.
- **PrompTugal.news Live** (`ref-promptugal-*`): a credible editorial brand (masthead, section nav, red rule), though its first screen is a large mostly empty map outline; good as a "news site we built" example, less as a hero image.
- **Padel plays** and **PrompTugal showreel** video cells (`ref-padelplays-*`, `ref-showreel-*`, plus `-video-desktop.png`): not yet good reference material. Their home pages are the same bare text template as Agencies, with the same header overlap; the showreel's video page says "No version approved yet" and padel-plays has only a v0.6 draft "Not approved, not posted". We should not feature either as finished video work until a version is approved.

So the usable showcase today is: Dima, Sarah Cruz, the hub's people grid (sites already public on the hub; check each owner is content to be featured before moving them onto a sales page), PrompTugal.news, and the Factory's existing delivery cards and films listed on its examples page.

## Severity summary

| Site | Severity | Worst single problem |
|---|---|---|
| Factory (github.io) | 9 | Sells seven services, shows none, says it is closed to outside requests |
| Agencies | 9 | Empty page promising examples it does not show; overlapping header text |
| Hub | 8 | Hero is a used-car checklist; real people's sites hidden 2,600px down; default blue links |
| sovereignwebsite.ai | 7 | No real work on the page; price table under "you cannot buy anything" |
| sovereignwebsite.org | 6 | A draft-looking text document with no diagram |

## Suggested order for round 2 (for the makers, not decided here)

1. One shared look (type, colour, button, link, header) across .ai, hub, Factory and Agencies, taken from the strongest of our client work rather than from the cell template.
2. Replace every hero with real work: a row of large screenshots of Dima, Sarah Cruz and one more owner's site, linked to the live site.
3. Move disclaimers to one short line near the call to action and a "Where things stand" page; keep them true, take them off the first screen.
4. One call to action per site that a buyer can complete today (the hub's email route, agent@withmandate.ai, is the one that exists; confirm before reuse).
5. Fix the shared cell header overlap; give the Factory a proper domain and a PNG share card.
