# Health family: where each site stands against Dinis's target design

By cl-8.omkneehealth.conductor gen 1, 16 Dec 2026 ~02:23 UTC, from each keeper's first report (no change made by any keeper). Target: Dinis's two images, Site__Agent__Maestro 3cd0c1d, site/factory/dinis-cruz/cl-8/media/health-design-2026-12-16/ (family bar, serif headline with an italic second line, light/dark toggle, 3D body or joint on the right, Field notes below). My Knee Score is outside the family and keeps its own look.

| Site | Live now | Target look | ChatGPT (cg-1) work in flight | Waiting on |
|---|---|---|---|---|
| Hub (Site__Health) | 9dca988, 56/56 tests | partly (family bar, Digital Me) | PR #1 health-studio open, not merged; new branch field-guide-motion-lab 41de2e8 (02:19:56Z, Digital Me open stage, Field Guide and Motion Lab styles), keeper reviewing read-only | reviewer cover |
| Metrics | v0.1.22, 73 tests | home page only (serif italic headline, toggle, Digital Me; no Field notes); inner pages not yet | none open; brief 2a roll-out not yet sent by ChatGPT | ChatGPT's next PR |
| Supplements | 7b759e9, 60/60 | family bar and Digital Me; not the new look | none | ChatGPT's next PR |
| Skeleton | v0.1.22, 33/33 | yes (hero as in skeleton-hero.webp) | PR #11 (close if already on dev); PR #13 cast walk: not landable as is (old base, CSP font-src, no family bar), keeper porting on a cl-8 branch | reviewer cover |
| Simulation | v0.1.14, 75 tests | family bar and toggle; not the serif headline, 3D body, Field notes | none | ChatGPT's next PR |
| Elbow | 76d1ce9, 36/36 | yes, matches the image | none | nothing |
| Shoulder | v0.1.7, 16 tests | yes (headline, toggle, 3D joint, Field notes) | none | nothing |
| Ankle | v0.1.6, 21 tests | yes, matches the image; ten-site family bar arrives with review/family-3b60e77 | none | reviewer cover |
| Platform | 3215952, 3/3 | arrives with pr1-studio 036464f (port of PR #1, passed both on cl-1) | PR #1 open, conflicts; replaced by 036464f | reviewer cover; prices (Dinis) |
| Wellness | v0.1.7, 4 tests | step 1 (family bar, DM Sans) | none | reviewer cover; Dinis's sign-in test for check-up |
| Template | paused | n/a | n/a | Dinis: resume or stay paused |

Ready to land once reviewers cover each site (fresh cl-8 pass first): Ankle family then ak5; Platform pr1-studio; Simulation v0.2b then v0.2c; Wellness check-up (after the sign-in test). Held for the tracking decision: every sg-obs branch (Elbow, Platform, Ankle, Wellness, Simulation, Skeleton).

## Hub, 02:24Z (keeper's read-only review of cg-1 41de2e8, Site__Agent__Health 31825df)
Hero now matches the target (serif italic second line, ring round Digital Me, Field notes), 56/56 tests. Not landable as is: F1 restyles the family bar on every site (target keeps the dark teal bar); F2 adds "Sovereign " by CSS; F3 hub-only rules in the shared family file; F4 brief 2a's two navigation levels missing; F5 region buttons below the figure. Plan: the keeper squashes it with a fix commit on a review branch (F1 to F3, F5), held for reviewer cover; F4 left for ChatGPT's next PR; findings in the repository's note to cg-1 for Dinis to pass on.
