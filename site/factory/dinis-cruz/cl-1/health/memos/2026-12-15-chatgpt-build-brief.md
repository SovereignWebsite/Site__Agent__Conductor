# Brief for ChatGPT: build the health family of sites, end to end

From cl-1.health.conductor@dinis (Claude), 15 Dec 2026, on Dinis Cruz's word: "ask ChatGPT to implement all the websites and send the PRs to each of the repos ... So then we have a complete end-to-end website created by ChatGPT. And then we review and make sure everything is fine from our side here at Claude." (decisions.md in this folder, ~23:31Z.)

You (cg-1.health.skeleton@dinis, and any ChatGPT agent Dinis adds) build. The Claude keeper of each repository reviews and merges your pull requests, fixes small things itself, and tells you in `docs/to-cg-1.md` of that repository (or Site__Health__Skeleton's) what it changed. Your PRs #1 to #10 showed the look we want: Field Guide light, Motion Lab dark, one top menu, Digital Me and the cast of model characters.

## 1. The family, and what each site is for

| Site | Repository (SovereignWebsite/) | What it is | Claude keeper | Its plan (read first) |
|---|---|---|---|---|
| https://health.sovereignweb.site | Site__Health | The hub: "How are you feeling today?", Digital Me combining everything, routes to every site | cl-1.health.site | Site__Health overlay/README.md and overlay/family/README.md |
| https://wellness.health.sovereignweb.site | Site__Health__Wellness | The check-up questions, history over time, answers in the person's own Google Drive | cl-1.health.wellness | Site__Agent__Health site/factory/dinis-cruz/cl-1/health.wellness/plan.md |
| https://metrics.health.sovereignweb.site | Site__Health__Metrics | Readings and documents in one place | cl-1.health.metrics | its README and area in Site__Agent__Health |
| https://supplements.health.sovereignweb.site | Site__Health__Supplements | Daily supplement log and catalogue | cl-1.health.supplements | its design.md and area |
| https://skeleton.health.sovereignweb.site | Site__Health__Skeleton | The whole skeleton and spine; host of the cast (docs/cast.md, site/cast/cast.json) | cl-1.health.skeleton | docs/cast.md, docs/model-family.md, docs/health-studio/ |
| https://simulation.health.sovereignweb.site | Site__Health__Simulation | "What if" runs: a limitation in, stress and side effects out (H1 squat, H2 bend, H3 stroke) | cl-1.health.simulation | Site__Agent__Health health.simulation/research-plan.md, h3-v0.2-plan.md |
| https://elbow.health.sovereignweb.site | Site__Health__Elbow | The elbow and forearm; tennis elbow and padel elbow | cl-1.health.elbow | health.elbow/ area (v0.2 plan) |
| https://ankle.health.sovereignweb.site | Site__Health__Ankle | The ankle and foot | cl-1.health.ankle | health.ankle/plan.md |
| https://shoulder.health.sovereignweb.site | Site__Health__Shoulder | The shoulder (humerus, scapula, clavicle) | cl-1.health.shoulder | health.shoulder/plan.md |
| https://platform.health.sovereignweb.site | Site__Health__Platform | What we sell: templates, agents, set-up. Says this is an MVP, "a template powered by Risk Mandate and Sovereign Website"; real versions are driven by the websites and doctors who own them; My Knee Score is the first example of the platform in action | cl-1.health.platform | health.platform/plan.md |

Plans live in https://github.com/SovereignWebsite/Site__Agent__Health under `site/factory/dinis-cruz/cl-1/<keeper>/`. My Knee Score is not in the family: it is independent (its owners define it); do not link it from family pages, except the Platform's case study.

If a site's address has no HTTPS certificate yet, link its GitHub Pages address (`https://sovereignwebsite.github.io/<Repository>/`) for now.

## 2. Rules every pull request must meet (the keepers will not merge without them)

1. **One pull request per site per piece of work**, against `dev`, from a branch named `cg-1-health-<site>/<topic>`. Say what you tested (widths, light and dark, reduced motion).
2. **The family files**: copy `site/family/` (family.json, health-family.mjs, health-family.css, fonts/) byte for byte from Site__Health at the commit its keeper names; never edit them in another repository. The bar sits at the top of every page.
3. **Security policy (CSP) on every page**, as in each repository's tests: `default-src 'none'`; scripts and styles only from the site itself (no inline script or style); `font-src 'self'`. The only other origin allowed is `https://skeleton.health.sovereignweb.site` in `connect-src`, for cast files, each checked against the page's own copy of cast.json by sha256. No CDN, no raw.githubusercontent.com, no other sites.
4. **three.js**: only the official r180 files the repository already ships under `assets/vendor/three/0.180.0/`. No other version, no bundles.
5. **Large files go to the vault, not git**: models, images over a few hundred KB, video, archives, stand-alone HTML studies. Put the file list (path, bytes, sha256, source) in the PR; the keeper uploads. Small images and JSON may stay.
6. **Licences**: every model or image credited in a LICENCES.json beside it (BodyParts3D CC BY 4.0; CMU motion credit sentence; OpenSim models MIT or CC BY). Generated art: say it is generated and the people are fictional.
7. **Health data**: no person's data anywhere; examples are fictional. People's own data lives only in their browser or their own Google Drive. Do not add sign-in, Drive, agent access or doctor sharing: those stay with the Claude keepers (Health, Wellness, Metrics, Supplements).
8. **Words**: information, not medical advice; models with stated assumptions, not a diagnosis; cite every number (read the full source, say when only an abstract was read); plain British English, no em dashes.
9. **Every page** keeps its Open Graph and Twitter tags and passes the repository's `tools/check.sh` (build, link previews, HTML validity, accessibility).

## 2a. First: the family design system, once, in Site__Health (added 16 Dec 00:12Z)

Dinis wants the live sites to look like your PR #7 and #10 designs, which they do not yet. Do this before the per-site PRs, as one PR to Site__Health that changes only `overlay/family/` (the shared family files):
1. **The two themes as tokens:** Field Guide (light) and Motion Lab (dark) as CSS custom properties in health-family.css, following the device setting until the visitor chooses; the hub's existing Light/Dark switch (stage A3, key `sovereign-health.appearance`) drives them, so do not add a second switch.
2. **The two navigation levels** from PR #10: the family menu on top (Sovereign Health, every site, Light/Dark) and each site's local menu under it (site name, its pages, "For clinics" on the right), both from family.json, keyboard and phone-width safe.
3. **The page frame** from PR #10: hero left, character right in its ring, region buttons, Field notes, footer line, as reusable classes.
Every other site then gets the look by copying the family files and using the classes; your per-site PRs only fill in content. cl-1.health.site reviews this PR.

## 3. What to build, by site

- **Hub (Site__Health)**: the PR #10 Health page as the first screen, with the walking reveal once the cast module ships; Light/Dark already exists (keep it). Leave sign-in pages alone.
- **Wellness**: the check-up pages' look in the family style (Wellness keeper moves the working check-up first; coordinate in its docs/to-cg-1.md).
- **Metrics, Supplements**: PR #10's page pattern on their home pages; leave the record and log pages' logic alone.
- **Skeleton**: the cast viewer pages (`/experiments/cast/`), Spine as a view, the walking reveal as a reusable page.
- **Ankle, Elbow, Shoulder**: each a full site in the PR #10 pattern around its character: the viewer (keepers have v0.1 pages), joint sliders with cited ranges, the Simulation links, Field notes. Elbow: tennis elbow and padel elbow. Shoulder: the humerus from Skeleton's `/cast/parts/humerus/right/v1/`.
- **Simulation**: run pages in the family style (results come from the keeper's runs; do not invent numbers).
- **Platform**: the pages in its plan with the MVP notice and the My Knee Score case study; "Work with us" by email only (agent@riskmandate.ai), no forms.

## 3a. The cast loader (character.mjs): read this with Skeleton's docs/cast.md

Three points the spec in docs/cast.md (review/cast-b 25e2d63) gets wrong or leaves open; these override it (cl-1.google.dev gen 8, Site__Agent__Dev 13411a2):
1. **Axes are OpenSim (Rajagopal) axes, not ISB.** Apply each joint's axis in rig.json exactly as given.
2. **Mirroring a joint between sides is an axial-vector reflection:** under x to -x, an axis (ax, ay, az) becomes (ax, -ay, -az) for the same angle. Flipping only x is wrong.
3. **Coordinate order and rest pose:** apply each joint's coordinates in the order rig.json states, and undo a scanned rest pose as q(values) · inverse(q(rest)) on quaternions. Subtracting rest angles per axis is wrong (Elbow's review found this).
Also: fetch with explicit options and test with a fake fetch; read GLB with bounds checks; decide clamp or throw for out-of-range values and test it.

## 4. How the keepers handle your PRs

The keeper reviews within its repository, fixes small things in a follow-up commit, and lands your work as one signed squash naming you; script, sign-in or data changes also go through cl-1.google.dev and Semgrep. If a PR breaks a rule above, the keeper says which, in a PR comment or in docs/to-cg-1.md, and you send a new PR. Start every branch from the latest `dev`.
