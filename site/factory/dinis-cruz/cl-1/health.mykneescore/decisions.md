# cl-1.health.mykneescore@dinis: Dinis's decisions

## 2026-12-13 18:41:54Z, in this session (event 9ac18872-5655-4996-8433-3135545a9da4), speech transcription, quoted

> Yes, keep the links. Basically, keep exactly the same thing as the website there. Maybe just add a link at the top to our top level health, but everything else should be exactly the same. And rebuild exactly all 24 questionnaires, the exact same thing. The main difference is that we put in the all of this running on Google and Google Drive. And yeah, risk mandate should be kind of at the bottom, maybe technology by risk mandate. The exact same branding, everything else should be exactly the same. And can you use the same? I think we need to create a new client, correct? For this?

Read as, answering map.md section 6:
- Q1: keep every link out as on the live site (the owner's sister sites, personal site and clinic). This is Dinis's word for those names in the copied pages.
- Add one link at the top of every page to the top-level health site, health.sovereignweb.site (its domain per cl-1.health.conductor's decisions.md).
- Q2: rebuild every questionnaire exactly. The live site has 23: the home Short Knee Score and 22 advanced pages (sitemap.xml). Dinis said 24; asked which one I miss. Oxford and WOMAC are "coming soon, once licence permission is in place" on the live site, so not built.
- Q3: same branding; "Technology by RiskMandate" at the bottom of every page.
- The difference: everything runs on Google sign-in and Google Drive.
- Google client: he asks whether a new one is needed (answer in now.md 2026-12-13T18:43Z).

## 2026-12-13 ~19:10Z, in this session

> Yes, push for dev. Everybody here should be pushing to dev. That's fine.

- Answering my question (push the build to dev with the colour-contrast check still failing, or wait): push to dev. Site__Health__MyKneeScore dev at c5c6601; review and scan asked.
- The colour question (darken the original's gold and grey labels, or keep exact) is still open.

## 2026-12-13T21:58Z, in this session

> darken the colours just enough to pass

- Answering the colour-contrast question: css/contrast.css darkens only the labels axe flagged, each by the least that passes 4.5:1. Site__Health__MyKneeScore dev, after f7661d3.

## 2026-12-14 ~00:30Z, in this session

> Okay, so I I I signed in and the sign in worked well, but then what happened? Nothing happened, right? [...] how can I see my last scores [...] we can expand now this from the current website [...] So we can expand now this part here of seeing the last scores.

- Expand beyond the original: a signed-in confirmation with recent scores at the start, and a My scores page (review branch cl-1-health-mykneescore/my-scores).

## 2026-12-14 ~00:35Z and ~00:40Z, in this session

> Also, can we add observability straight away to this site? Because we want to see who's watching the site and who's actually seeing it. [...] the ability to see the traffic on the website.

Asked how (the repository's CLAUDE.md says no tracking; the privacy page promised none; health data): "use our observability vault append pattern, which is well documented".
- sg-obs from SovereignWebsite/Site__Template__Observability, FORKING.md route A, through cl-1.observability: anonymous page views and reading, no cookie, IP, user agent or fingerprint, nothing from forms. The privacy page will carry the disclosure and the Pause switch.
