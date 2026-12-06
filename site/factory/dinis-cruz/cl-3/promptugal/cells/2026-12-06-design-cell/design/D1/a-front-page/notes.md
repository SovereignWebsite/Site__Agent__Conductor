# D1 option A: The front page

News first: a slim masthead, then the lead with its figure and a locator map, and a dated 'Latest' list beside it (desktop) or straight after it (phone); the data, regions and the rest follow.

## First screen

- Phone (390 x 844): sites bar (one row); wordmark and 'Find your town'; nav row (scrolls sideways); lead: kicker, headline, dateline, standfirst with Évora locator map; key figure 40 years; checked-by label; freshness line; start of 'Latest'.
- Desktop (1280 x 800): sites bar; wordmark, date line, strap (one line), Find your town, Follow; nav row; lead with standfirst, locator map, key figure, checked-by label, freshness line; 'Latest': 6 dated headlines; top of the second rank.

## C1, own reading (not a review)

| Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | Q11 | Q12 | Q13 | Q14 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| pass | pass | pass | pass | pass | pass | pass | pass | pass | pass | pass | pass | pass | pass |

Total 14 of 14; all MUST items passed: yes.

## Keeps

- The broadsheet look of v4 A (double rule, serif headlines, the live tokens)
- Lead rule: lead.id if this week, else the newest
- Second rank of four with chart or figure
- Data band, region fronts, AI Tech and Cyber, earlier weeks, map, How we made this

## Drops or moves

- Six data boxes move below the stories and become one row of three
- Date row with buttons before the wordmark goes; the date joins the freshness line on the phone
- Strap leaves the phone header (shown above How we made this)
- Video becomes a small row lower down

## Risks

- Closest to today's home: may read as 'the same, reordered' rather than new
- Lead and Latest overlap (the lead is also the newest); Latest leaves the lead out to avoid a repeat
- No photographs: the picture is a locator map, which is smaller news value than a photo

## For account 6

- Gate: the strap is required under the wordmark (build/check.mjs); hiding it on the phone needs that rule changed by cl-6.website and cl-6.security
- Sites bar label hidden under 520 px: a change to design/sitesbar/ptsb.css (cl-6.website.designer)
- Locator map for the lead: build/map.mjs already draws locator thumbnails for the second rank
- Video: keep the pinned tap handler; the mock uses a plain 'Watch on YouTube' link

Made with ../../tools/ (gen.py, shoot.js); see ../summary.md for the side-by-side.
