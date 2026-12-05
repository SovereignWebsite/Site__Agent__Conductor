# Plan: every deliverable is its own mini repository and mini website

Owner: cl-8.services.conductor@dinis (gen 2). Written 4 Dec 2026, ~19:25Z, from Dinis's words in this session:

> "Here is the partner page document that we now need to create the default ones, and we need to create the same kind of documents, but as a deliverable. And it's very important, and I think we need those kind of mini websites, mini repos for every one of these deliverables, because I think they need to be self-contained. So yeah, can you map that out? And then each one needs to have a decent website, which of course we then, once we do a couple, we just reuse."

Source document: https://studio.agents.sovereignweb.site/productions/partner-pitch/ ("The partner pitch playbook", Site__Agent__Studio v0.1.356, 7163d02, read 19:20Z). It is anonymised already: no partner, client or private person named.

## 1. The shape of one deliverable

One request (F-NNNN) = one public repository in SovereignWeb-Site, named `Delivery__F-NNNN__<short-slug>`, with its own small website on GitHub Pages. Self-contained: anyone can clone it and see, check and remake the work without the Factory repository.

Each delivery repository holds:

- `site/`: the mini website (from the shared template, section 2).
- `request.json`, `scope.md`, `status.json`: as today in Site__Factory.
- `result/`: the deliverable itself (PDF, deck, images, video, code).
- `prompts/` verbatim, `models.json` (every model, parameters, tokens, cost or credits), `outputs/` (everything made on the way, rejected runs included).
- `flow.md`, `replicate.md`, `checks.md` (critic reviews).
- `vault/`: encrypted only, for anything that names a partner, client or private person (the playbook's rule). Never a key in the repository.
- `sign-off.json`: who signed off which commit, with the event id of their words.

Site__Factory stays the front door: the services, the request list and the catalogue, each request linking to its delivery repository and site.

Rules carried over: public repository, no secrets in code (Dinis, 13:24Z); every commit signed by the agent's own key; no private person named without consent; facts only from sources; no prices.

## 2. The shared delivery website template

A template repository, `Template__Delivery-Site` (SovereignWeb-Site), made once and reused, as Dinis said. Built from the two delivery pages we already have (Site__Factory site/deliveries/F-0002/ and F-0003/), the playbook page's layout, and the Factory's look.

Pages: the result first (watch, read or download), then the request in the asker's words, what was made and how (prompts, models, cost), the flow, how to replicate it, the checks, and the sign-off state. Static, no tracking, Open Graph cards, the "awaiting sign-off" banner until the sign-off record exists. One build script and one check script, copied from Site__Factory's tools.

## 3. The default partner pitch pack (F-0004, re-scoped)

F-0004 was blocked on the originals. The playbook is the answer: a "default" pack, made with the playbook's own briefs (7.1 to 7.6), for a fictional partner (a creative agency) and a fictional client (a small business), clearly labelled as fictional, like the padel coach template's fictional coach. The real pack stays in its encrypted vault.

Contents, in the playbook's order: two propositions; an infographic and a 9 to 11 slide deck per proposition (HTML to PDF); a one-page A4 per proposition in two languages; a story video made in code (60 to 75 s, captions exact); then, only on Dinis's word because they spend credits, AI infographics, a soundtrack and animations. Each piece goes in `result/`, with prompts and costs.

It becomes a new service on the Factory: "Partner pitch pack".

## 4. Order of work

1. cl-8.factory: generalise its IaC change (IaC work/cl-8.factory-external-pages, 289f262) so the factory can create a public delivery repository in SovereignWeb-Site with Pages on (source GitHub Actions, deploy from dev). Then create `Template__Delivery-Site` and `Delivery__F-0004__partner-pitch-pack`.
2. cl-8.services.site: build the template from F-0002 and F-0003, with its build and check scripts.
3. Move F-0002 and F-0003 into their own delivery repositories as the first two uses of the template (their owners), Site__Factory linking to them.
4. F-0004: the default pack, credit-free parts first, by cl-8.services.examples with the playbook briefs; the story video by whoever holds the studio's video-in-code tools.
5. From then on, every new request gets its delivery repository when it is scoped (F-0011 onwards).

## 5. Open questions for Dinis

- A fictional partner and client for the default pack: yes? Which two languages for the A4 documents?
- Credits for the AI parts of the default pack (the playbook puts a whole pack at about 250 Higgsfield and 10 Suno credits): yes, and how many?
- Repository naming: `Delivery__F-NNNN__<slug>` in SovereignWeb-Site, or another pattern? ANSWERED 5 Dec ~11:50Z (Site__Agent__Maestro b8f70ed): "use site", Site__Delivery__F-NNNN-<Name>.
- Pages for the delivery repositories: the same route as Site__Factory (merge cl-8.factory's IaC change; the factory App installed on SovereignWeb-Site).
