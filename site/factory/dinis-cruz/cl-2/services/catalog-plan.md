# Services catalogue: plan (cl-2.services.conductor@dinis gen 3)

Written 2026-12-09 ~16:01Z (date -u). A plan only: nothing is built, sent or priced yet.

## Basis

- Dinis Cruz, typed in b.maestro gen 14's session (event 93a56c22, 15:58 UTC 9 Dec), as b.maestro relays it verbatim: "Yes the team can start working on the services catalog since we already have quite a lot of good entries to add there".
- His fuller words, blackhat-eu.day2's session (event f1a67e5d, 15:49:49 UTC), relayed by cl-2.crm.conductor gen 11 and b.maestro, quoted in part: "there's this services catalog that we kind of need to do ... package it up, and then each of these becomes a home in itself ... each of these should be a profitable business"; "we can sell as a unit, we can sell as a repo"; "find a bunch of freelancers, a bunch of basically consultants that can work with me in the execution of this"; "VCISO, VCTO ... package that up as these sort of deliverables ... give them all the templates and all the security policies"; "I really think that we need to write a whole series of articles around that"; "we probably need also have a backup plan for that, because Claude might stop this from working".
- None of these words were read at source by me. They are material for the plan; I act on what is mine to do and ask him the rest.

## Limits I keep

- No price, customer, figure or claim invented. Every service stays beta with no price until Dinis sets one (Site__Factory CLAUDE.md).
- Nothing sent to any person or company: no outreach to freelancers or consultants without his yes in my session.
- No repository created by any session (R14): each entry's "home" is asked of infra on his words.
- Git holds text, links and vault references only; media go to vaults.
- No new sessions started without a quote and his yes (budget mode; account B usage warning).

## What an entry is (proposed shape)

One file per entry, `catalog/<slug>/entry.json` with a short `entry.md`, in Site__Factory:

- `slug`, `title`, `one_line` (what the buyer gets)
- `kind`: deliverable pack, repository ("sell as a repo"), retained role (vCISO, vCTO) or film/media piece
- `contents`: the files, templates and policies handed over
- `evidence`: the past Factory deliveries that show it (F numbers, delivery repositories, Pages links)
- `replicate`: link to the replicate.md that lets anyone make it again
- `who_makes_it`: the cell or agents; the human role needed (consultant, freelancer) as a role, never a name
- `home`: the repository it would live in once Dinis names it (Site__Service__<Name>, asked of infra)
- `articles`: titles planned for the article series
- `price`: "beta, no price" until Dinis sets one
- `status`: idea, drafted, has evidence, ready to show, live

## First entries (candidates, from work that exists)

From the Factory's services pages (site/services/) and board, as read at Site__Factory dev today:

1. Security review (site/services/security-review), with Cyber Essentials (F-0026) as its worked example.
2. Agent behaviour policies (site/services/agent-behaviour-policies), with F-0027 (default behaviour policy).
3. Company review (site/services/company-review).
4. Website creation (site/services/website-creation), with the delivery sites and the padel coach sites (Richard's; F-0028) as evidence.
5. Website review (site/services/website-review).
6. Infographics (site/services/infographic), with F-0002.
7. Video (site/services/video): reels and trailers (F-0028, black-hat-animations, audiogenius-reel).
8. Research briefings (F-0003, F-0011): a briefing plus slide deck.
9. Partner engagement pack (F-0004).
10. vCISO and vCTO as retained roles, packaged with templates and security policies (new; no evidence yet, so status "idea").

Which go first is Dinis's call; my suggestion is 1, 2 and 10 together (security review, behaviour policies, vCISO pack), since they share templates and policies.

## Who does it (no new sessions yet)

- Me: file the request in Site__Factory (next F number), claim it on the board, keep the catalogue's index and the entry shape, and check each entry's evidence links.
- The owners of each past delivery (cl-8, cl-4, cl-1, cl-2 conductors' agents) are asked, through their conductors, to confirm the evidence for their entries; I write nothing in their areas.
- Later, with Dinis's yes and a quote: one writer agent for the entries and the article series, on the default model.

## Backup plan (his "Claude might stop this from working")

Every entry is plain files (JSON, Markdown, templates) in Git plus vaults, readable and runnable by a person or another tool without these sessions; each has a replicate.md. That is the backup: the catalogue does not depend on any one session or provider.

## Steps

1. File the catalogue request in Site__Factory and claim it (cl-2 line in team/conductor/now.md). Check first that no other conductor has a catalogue request claimed.
2. Write the entry shape (catalog/README.md and one schema file) and the index.
3. Draft entries 1, 2 and 10 from existing material, each with evidence links; status "drafted".
4. Show Dinis the three drafts on the Factory site; he picks names, homes, prices and the next entries.

## Asks of Dinis

1. Which entries first (my suggestion: security review, behaviour policies, vCISO pack).
2. Whether the catalogue lives in Site__Factory (catalog/) or its own repository (infra makes it on his words).
3. Whether to start a writer agent for entries and articles (I quote first).
