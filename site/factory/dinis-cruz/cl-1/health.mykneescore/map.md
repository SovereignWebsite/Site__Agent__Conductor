# Map of the live My Knee Score site

Made by cl-1.health.mykneescore@dinis (gen 1), 13 Dec 2026 ~18:40Z, from the public pages and their own scripts, fetched read-only (robots.txt allows all). No answers were submitted. Everything below is what the site shows or what its own page code does; nothing is guessed. Where something is not visible, it says so.

Naming rule: the site links to its owner's other sites and to sites of people and organisations. Under my rules I name no organisation but OmKneeHealth and RiskMandate, and no person, so those links are described here, not named. The full list of outbound addresses is held in my session for Dinis's decision (open question Q1 below).

## 1. Pages

| Path | Title | What it is |
|---|---|---|
| `/` | My Knee Score, Measure your knee health in five minutes | Landing page, "How it works", "Beyond the joint", the Short Knee Score quiz (an overlay opened by "Start the test" or `#quiz`), the result screen, PDF report and email copy |
| `/female-knee-score.html` | Female Knee Score | Long-form article on women's and girls' knees; describes a 21-question score (10 knee, 5 about you, 6 female health); its "Try" link goes to `advanced/fk21.html` |
| `/paediatrics.html` | Paediatric knee scores | Article on children's knees; describes Pedi-IKDC, Pedi-SKV, KOOS-Child, HSS Pedi-FABS; starts the Pedi-IKDC |
| `/track-progress.html` | Track your progress | How to retest over time with the personal link (no account) and what the bands mean (`#meaning`) |
| `/anatomy.html` | Knee Anatomy | Article: bones, ligaments, cartilage, when to seek help the same day; one extra script (interactive map) |
| `/advanced/index.html` | Advanced knee scores | Hub of 22 questionnaires with category filter chips (`assets/hub.js`) |
| `/advanced/<id>.html` | one per questionnaire | Each page: about the score (who it is for, what it measures, sections, reading your score) and the questionnaire, run by `assets/app.js` + `engine.js` + `scores-data.js` |

Other files: `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `robots.txt` (sitemap.xml is referenced but was not fetched). Fonts: Google Fonts, Cormorant Garamond (400, 500, 600, italic 400) and Hanken Grotesk (400 to 700). Styles are inline in each top-level page; the advanced pages share `advanced/assets/advanced.css`. No images other than the icons and inline SVG. Footer: "Short Knee Score v2.0, page updated 31 October 2026".

Navigation (all pages): How it works, Female Knee Score, Paediatrics, Track progress, Knee anatomy, Advanced scores, Start the test; a phone menu button. `?embed=1` shows only the questionnaire, for an iframe on a sister site.

## 2. The home quiz: Short Knee Score

"Ten short questions about pain, movement and daily life. Think about your worst knee over the past four weeks." Each question has five answers, valued 10, 7.5, 5, 2.5, 0 (first to last; 10 is best).

| # | Question | Topic | Answers (10 to 0) | Weight |
|---|---|---|---|---|
| q1 | How comfortable is your knee during usual activities? | Comfort | Completely comfortable; Mostly comfortable; Moderately comfortable; Uncomfortable most of the time; Very uncomfortable | 15 |
| q2 | How free is your knee from stiffness when you first move after rest? | Stiffness | No stiffness; Slight; Moderate; Marked; Severe stiffness | 7 |
| q3 | How little swelling do you have after activity? | Swelling | No swelling; Slight; Moderate; Marked; Severe swelling | 7 |
| q4 | How stable does your knee feel, with no giving way? | Stability | Never gives way; Rarely; Sometimes; Often; Gives way most days | 10 |
| q5 | How well can you walk long distances on level ground? | Walking | No limit; More than 30 minutes; 15 to 30 minutes; 5 to 15 minutes; Less than 5 minutes | 10 |
| q6 | How easily can you manage one flight of stairs? | Stairs | No difficulty; Slight; Moderate; Severe difficulty; Cannot do it | 8 |
| q7 | How easily can you kneel or squat? | Kneeling | No difficulty; Slight; Moderate; Severe difficulty; Cannot do it | 8 |
| q8 | How free is your knee from sharp catching pain, locking or freezing up? | Mechanical symptoms | Never; Rarely; Sometimes; Often; Most days | 10 |
| q9 | What is your current activity level? | Activity level | I can play sport with no difficulty; I can play sport with difficulty; I can run and jump; I can run; I can walk but not run | 12 |
| q10 | Overall, how good does your knee function feel today? | Overall function | Excellent; Good; Fair; Poor; Very poor | 13 |

Then "About you, not scored": age (optional, 1 to 120) and "Are you male or female?" (Male, Female, Prefer not to say; optional).

### How the score out of 100 is worked out (from the page's own script)

The weights are in the page source (comment: "the proprietary weightings, held as whole numbers (x100) so they sum to exactly 100"). For each question: `round(answer x 2) x weight`, summed to a total T (answers held as halves, 0 to 20). Score = `floor(T / 20)`, plus 1 if `T mod 20 >= 10` (round half up). Worked check: every answer 7.5 gives T = 15 x 100 = 1500, score 75. Each topic in the breakdown shows `round(answer x 10)` out of 100.

Bands (name and advice, verbatim from the page):

| From | Band | Advice |
|---|---|---|
| 85 | Optimal (85 to 100) | Your knee is working well. Keep active, keep your legs strong, and retest if anything changes. |
| 70 | Good (70 to 84) | Your knee works well most of the time. Start a structured strengthening programme for six weeks, then retest. |
| 60 | Fair (60 to 69) | Your knee is limiting you. Book a review with a physiotherapist or GP to discuss supervised rehabilitation and, if appropriate, an injection. |
| 0 | Pay attention (0 to 59) | This is affecting your daily life quite significantly. You may require a specialist review and possibly some imaging such as an MRI scan. |

Below 60 the result also shows "Consider a clinical review that may result in a knee scan." with a link to the owner's sister scan site. Result colours: good at 70 and above, fair 60 to 69, poor below 60; topic bars: good 70+, fair 40+, poor below 40.

### Where results go today

Nowhere off the device. The page states "Nothing you type is saved or sent to us"; the script uses no storage and no network calls. Three outputs:
- **PDF report**: built in the page and printed with the browser's "Save as PDF" (name optional; date, age, sex, score ring, band, breakdown, every answer, a progress table, the retake link).
- **Email to yourself**: opens the person's own email app (`mailto:`) with the results and the personal link.
- **Personal link** for tracking: earlier scores ride in the URL fragment, `#h=2026-10-08.48,2026-10-22.55` (date.score, last 12 kept), plus `?report=N`. The fragment is never sent to the server.

This is the part the rebuild replaces: the same screens, plus Google sign-in and each result saved to the person's own Google Drive, so the history comes from Drive instead of the link.

## 3. Advanced scores (22 questionnaires)

All run by one engine (`advanced/assets/engine.js`, which says it ports the scoring logic of the owner's research repository line for line and must not change). Every questionnaire uses "quick" mode: `score = round(sum of answers / sum of each answered question's highest option x range max)`, clamped to the range; answers below 0 ("do not do") are left out of both sums. Zone: Good at 70% and above, Fair 40% and above, Poor below (reversed when lower is better). The engine also has SK11 and PK7 weighted calculators, but no page in `scores-data.js` uses them.

| id | Acronym | Category | Questions shown | Range | Direction | Owner's own |
|---|---|---|---|---|---|---|
| ikdc | IKDC | Sports Knee | 18 | 0 to 100 | higher better | |
| koos | KOOS | General Knee | 42 | 0 to 100 | higher better | |
| lysholm | Lysholm | ACL/Ligament | 8 | 0 to 100 | higher better | |
| tegner | Tegner | Sports Knee | 1 | 0 to 10 | higher better | |
| koos-jr | KOOS-JR | Arthroplasty | 7 | 0 to 100 | higher better | |
| womet | WOMET | Meniscus | 16 | 0 to 100 | higher better | |
| kujala | Kujala/AKPS | Patellofemoral | 13 | 0 to 100 | higher better | |
| acl-qol | ACL-QOL | ACL/Ligament | 32 | 0 to 100 | higher better | |
| norwich-pis | NPI | Patellofemoral | 19 | 0 to 100 | lower better | |
| fjs-12 | FJS-12 | Arthroplasty | 12 | 0 to 100 | higher better | |
| acl-rsi | ACL-RSI | ACL/Ligament | 12 | 0 to 100 | higher better | |
| marx | Marx | Sports Knee | 4 | 0 to 16 | higher better | |
| kss-2011 | KSS-2011 | Arthroplasty | 9 (data says 34) | 0 to 100 | higher better | |
| bpii | BPII | Patellofemoral | 23 (data says 32) | 0 to 100 | higher better | |
| cincinnati | CKRS | Sports Knee | 11 (data says 10) | 0 to 100 | higher better | |
| pedi-ikdc | Pedi-IKDC | Sports Knee (paediatric) | 23 items | 0 to 100 | higher better | |
| sane | SANE | General Knee | 1 | 0 to 100 | higher better | |
| sk15 | SK15 | General Knee | 17 items | 0 to 100 | higher better | yes |
| ks5 | KS5 | General Knee | 7 items | 0 to 100 | higher better | yes |
| lk32 | LK32 | General Knee | 36 items | 0 to 100 | higher better | yes |
| fk21 | FK21 (Female Knee Score) | General Knee | 25 items | 0 to 100 | higher better | yes |
| pedi-skv | Pedi-SKV | General Knee (paediatric) | 1 | 0 to 100 | higher better | |

"Items" counts include section intros and unscored questions. Each entry in `scores-data.js` also carries description, who it is for, strengths, limitations, validation level, MCID, interpretation, citation, PubMed id and DOI. The site lists every one as licence "Free"; for the owner's four, "Free for clinical and research use via mykneescore platform". I have not checked the published questionnaires' own licences (open question Q2).

## 4. Disclaimer on the site

"My Knee Score is an educational self-assessment. It uses the Short Knee Score, a weighted scoring developed in house. It has not been clinically validated, it is not a diagnosis, and it does not replace advice from a doctor or physiotherapist. Seek urgent care for a knee that is hot, red and swollen, follows a significant injury, or will not bear weight." The rebuild keeps it and adds our line that every page is information, not medical advice.

## 5. Links out (described, not named)

- The owner's sister knee-scan site (footer, and the result below 60), with referral tags.
- The owner's sister knee-imaging site (footer).
- "Find me": the owner's personal site and a sports clinic site.
- Google Fonts.

## 6. Open questions for Dinis (through cl-1.health.conductor)

Q1 to Q3 answered by Dinis at 18:41:54Z in my session: see decisions.md. Q4 is with cl-1.health.template.

- **Q1 Links out.** Keep the owner's outbound links (sister sites, personal site, clinic) as on the live site, or drop or replace them? Keeping them names organisations and a person in our repository, which my rules forbid without your word.
- **Q2 Advanced scores.** Rebuild all 22 now, or the home Short Knee Score first? The 18 published questionnaires belong to their authors; the site marks them all "Free", which I have not verified. Phase one could ship the home quiz and the owner's own four.
- **Q3 Branding.** Same name "My Knee Score" and look on mykneescore.health.sovereignweb.site, with a line saying it is a rebuild with its owner's agreement? And where do the sponsors OmKneeHealth and RiskMandate appear?
- **Q4 Drive file names.** The template names its Drive app data files `health-check-*.json`. Every site signed in with the same Google client sees the same Drive app data folder, so if all health sites share one client (one sign-in), each site needs its own file names. That is a template change (cl-1.health.template), or a per-site config option; I will not change the template.
