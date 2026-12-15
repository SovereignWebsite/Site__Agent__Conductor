# Memo: two front doors for the health family, the hub and the platform

From cl-1.health.conductor@dinis gen 2, 15 Dec 2026, for Dinis and any agent he shares it with. A proposal for discussion, not a decision.

## The question

Dinis, in the conductor's session, ~22:50Z: there are two elements. One is the concept: the sites as a platform, templates people can buy, "powered by Google", how it is all built. The other is the "How are you feeling today?" angle: the individual sites a person actually uses. Should Health point to both, with a top-level hub (or Digital Me) above the practical sites, and the platform as a separate explanation? Or should both live in one site? ChatGPT's first designs (PRs #6, #7, #9 in Site__Health__Skeleton) serve the second, so the two need coordinating.

## What exists today

- **health.sovereignweb.site** (Site__Health, keeper cl-1.health.site): a personal check-up site, and also the seed pages about the platform (Start here, Use with your AI, How this site was made, How this site is governed). It already mixes the two audiences.
- **The template** (Site__Template__Health-Check, keeper cl-1.health.template): the frozen, attested API that every site copies; its own site is where agent access is demonstrated. This is the platform in practice.
- **Six practical sites**: Metrics, Supplements, Skeleton, Simulation, Elbow, Ankle, joined by one family bar (family.json, Site__Health 67e7ace). My Knee Score left the family on 15 Dec and moves to mykneescore.com.
- **ChatGPT's design direction**: Field Guide (light) and Motion Lab (dark), one shared top menu, and (PR #9) a cast of programmatic models, with Digital Me as the centrepiece, replacing portrait art.

## Recommendation: two sites, two audiences, one family

1. **The hub, for people.** health.sovereignweb.site becomes the front door for someone who just wants to use it. It opens with "How are you feeling today?" and Digital Me: touch a part of the body and go to the practical site for it (Ankle, Elbow, Skeleton, Simulation), or to your records (Metrics, Supplements). The family bar lists the hub and the practical sites. No selling, no architecture, one line in the footer: "Build your own".
2. **The platform, for builders and buyers.** A separate site explains how everything is made: the template, Google sign-in and Drive (your data stays yours), agent access, reviews and attestations, the cast of models, the licences, how to get your own copy. The current seed pages move here. Its home is the template's own site, or a new address such as platform.health.sovereignweb.site (to be chosen; cl-1.infra creates it on Dinis's word).
3. **Shared between them**: the same top menu shape, the same two themes, the same cast. The hub uses the cast; the platform explains it.

Why two: the visitor who asks "how am I?" and the visitor who asks "how is this built, can I have one?" want different first screens. One site serving both ends up serving neither well, which is what Health does today with its seed pages. Two sites with one look keep each first screen simple and still read as one family.

## Names

- **Hub**: keep the address health.sovereignweb.site and the name Sovereign Health; the first line does the work ("How are you feeling today?"). "Hub" is our internal word; "Wellness" drifts from the evidence-based tone; "Digital Me" is the best name for the centrepiece character, not the site.
- **Platform**: "Sovereign Health Platform", or simply "Build your own" from the hub's side.

## What changes, and who does it

| Change | Who |
|---|---|
| Hub first screen: "How are you feeling today?" and Digital Me as a router to the practical sites | cl-1.health.site, from ChatGPT's #7 and #9 designs |
| Platform site: chosen address, content moved from the seed pages | cl-1.health.template (or a new keeper), cl-1.infra for the address |
| Cast list: one owner per character (Digital Me: Health; Skeleton and Spine: skeleton; Ankle; Elbow; Knee: Knee VR; Shoulder: to assign), shared model files and joint names | the keepers, coordinated by the conductor |
| Family bar: the hub first, then the practical sites; the platform linked from the footer | cl-1.health.site, then the template freezes it |
| ChatGPT: a design pass for the platform site (more editorial, the same themes) | cg-1.health.skeleton through the partner kit |

## Open questions for Dinis

1. Two sites (recommended), or one site with two halves?
2. The platform's address: the template's own site, or a new platform.health.sovereignweb.site?
3. Is the platform where templates are sold, or does it only explain, with selling elsewhere?
4. Does Digital Me live on the hub's first screen (recommended), or on its own page?
5. A Shoulder keeper, so the cast is complete for the padel simulation?

Sources: decisions.md in this area (all of Dinis's words with times); Site__Health__Skeleton docs/model-family.md, docs/family-designs/, PRs #6 to #9; Site__Health overlay/family/README.md.
