import json
D='/home/user/Site__Agent__Conductor/site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/design/D1'
M={o:json.load(open(f'measures-{o}.json')) for o in ['a-front-page','b-the-week','c-town-by-town']}
def meas(o):
    m=M[o]; r={}
    for w in ['390','1280']:
        x=m[w]; r[w]={k:x[k] for k in ['header_bottom_px','lead_story_top_px','first_picture_top_px','page_height_screens']}
    r['html_kb']=m['html_kb']; r['scripts']=m['390']['scripts']; r['external_requests']=m['390']['external_requests']; r['side_scroll_390']=m['390']['side_scroll']
    return r
def files(o): return {"mock":f"design/D1/{o}/mock.html","390_light":f"design/D1/{o}/390-light.png","390_dark":f"design/D1/{o}/390-dark.png","1280_light":f"design/D1/{o}/1280-light.png","1280_dark":f"design/D1/{o}/1280-dark.png","390_fold":f"design/D1/{o}/390-light-fold.png","1280_fold":f"design/D1/{o}/1280-light-fold.png","notes":f"design/D1/{o}/notes.md"}
COMMON_ANS=[
 {"finding":"C1-Q8","part":"no wall, bar, pop-up or advert","how":"Kept: nothing covers the first screen (R2 pattern 5; R2 'Where PrompTugal is ahead')."},
 {"finding":"C1-Q9","part":"weight","how":"Kept light: one HTML file, no script, no outside request (R2 pattern 7)."},
 {"finding":"C1-Q10","part":"video tile","how":"The poster is a small thumbnail with the play control beside it, never over the wordmark inside the poster (R1 'Broken-looking or weak parts' 1)."},
 {"finding":"C1-Q11","part":"data strip","how":"The six boxes no longer sit before the lead (R1 'Broken-looking' 3; R2 pattern 8)."},
 {"finding":"C1-Q12","part":"strap","how":"One line on desktop; on the phone the strap moves out of the header to sit above 'How we made this', and the 'Checked by agents' label on the lead is the trust link in the first screen."},
]
SC={
 "a-front-page":{"Q1":"pass","Q2":"pass","Q3":"pass","Q4":"pass","Q5":"pass","Q6":"pass","Q7":"pass","Q8":"pass","Q9":"pass","Q10":"pass","Q11":"pass","Q12":"pass","Q13":"pass","Q14":"pass"},
 "b-the-week":{"Q1":"pass","Q2":"pass","Q3":"pass","Q4":"pass","Q5":"pass","Q6":"pass","Q7":"pass","Q8":"pass","Q9":"pass","Q10":"pass","Q11":"pass","Q12":"pass","Q13":"pass","Q14":"pass"},
 "c-town-by-town":{"Q1":"pass","Q2":"pass","Q3":"pass","Q4":"pass","Q5":"pass","Q6":"pass","Q7":"partly","Q8":"pass","Q9":"pass","Q10":"pass","Q11":"pass","Q12":"pass","Q13":"pass","Q14":"pass"},
}
def score(o): return sum({"pass":1,"partly":.5,"fail":0}[v] for v in SC[o].values())
O=[
 dict(id="a-front-page",name="The front page",
  idea="News first: a slim masthead, then the lead with its figure and a locator map, and a dated 'Latest' list beside it (desktop) or straight after it (phone); the data, regions and the rest follow.",
  for_reader="Today's lead story and what is new, dated, before any scrolling.",
  answers=[
   {"finding":"C1-Q1","part":"masthead","how":"Sites bar in one row, smaller wordmark, one nav row that scrolls sideways: header 119 px (phone), 184 px (desktop)."},
   {"finding":"C1-Q2","part":"lead","how":"Lead headline at 157 px (phone) and 222 px (desktop), against R1's 1,564 and 971 (R2 pattern 1)."},
   {"finding":"C1-Q3","part":"picture","how":"A locator map of Évora beside the lead, drawn from the site's own map outline: 265 px (phone), 322 px (desktop). Not a photograph (R2 pattern 2)."},
   {"finding":"C1-Q4","part":"between header and lead","how":"Nothing: the lead starts 38 px under the header."},
   {"finding":"C1-Q5","part":"nav rows","how":"Phone: sites bar plus one scrolling nav row (2 rows)."},
   {"finding":"C1-Q6","part":"freshness","how":"'Updated 6 Dec 2026 · nothing new since 1 Dec' under the lead, with the date on the phone; every card dated (R2 pattern 6)."},
   {"finding":"C1-Q7","part":"Latest","how":"A dated 'Latest' list in the right column on desktop, directly after the lead on the phone (R2 pattern 9)."},
   {"finding":"C1-Q13","part":"my town","how":"'Find your town' after the wordmark; 'Follow (feed)' on desktop only."},
  ]+COMMON_ANS,
  first_screen={"390":["sites bar (one row)","wordmark and 'Find your town'","nav row (scrolls sideways)","lead: kicker, headline, dateline, standfirst with Évora locator map","key figure 40 years","checked-by label","freshness line","start of 'Latest'"],
                "1280":["sites bar","wordmark, date line, strap (one line), Find your town, Follow","nav row","lead with standfirst, locator map, key figure, checked-by label, freshness line","'Latest': 6 dated headlines","top of the second rank"]},
  keeps=["The broadsheet look of v4 A (double rule, serif headlines, the live tokens)","Lead rule: lead.id if this week, else the newest","Second rank of four with chart or figure","Data band, region fronts, AI Tech and Cyber, earlier weeks, map, How we made this"],
  drops_or_moves=["Six data boxes move below the stories and become one row of three","Date row with buttons before the wordmark goes; the date joins the freshness line on the phone","Strap leaves the phone header (shown above How we made this)","Video becomes a small row lower down"],
  risks=["Closest to today's home: may read as 'the same, reordered' rather than new","Lead and Latest overlap (the lead is also the newest); Latest leaves the lead out to avoid a repeat","No photographs: the picture is a locator map, which is smaller news value than a photo"],
  for_build=["Gate: the strap is required under the wordmark (build/check.mjs); hiding it on the phone needs that rule changed by cl-6.website and cl-6.security","Sites bar label hidden under 520 px: a change to design/sitesbar/ptsb.css (cl-6.website.designer)","Locator map for the lead: build/map.mjs already draws locator thumbnails for the second rank","Video: keep the pinned tap handler; the mock uses a plain 'Watch on YouTube' link"]),
 dict(id="b-the-week",name="The week",
  idea="The home is this week's edition: one numbered list of the week's stories (1 is the lead) with their figures and dates, an honest count and an end note, 'The week in numbers' beside it; earlier weeks follow as cards.",
  for_reader="How many stories this week, what they are, and that the list is complete so far.",
  answers=[
   {"finding":"C1-Q1","part":"masthead","how":"Wordmark and one nav row: header 118 px (phone), 162 px (desktop)."},
   {"finding":"C1-Q2","part":"lead","how":"Item 1 of the week, headline at 244 px (phone) and 248 px (desktop)."},
   {"finding":"C1-Q3","part":"picture","how":"Locator map in item 1: 379 px (phone), 342 px (desktop). Not a photograph."},
   {"finding":"C1-Q4","part":"between header and lead","how":"Only the edition heading 'Week 49 · this week so far' with its count and freshness (about 90 px)."},
   {"finding":"C1-Q5","part":"nav rows","how":"Phone: sites bar plus one scrolling nav row."},
   {"finding":"C1-Q6","part":"freshness","how":"The edition heading says '7 stories · updated Sunday 6 Dec · nothing new since 1 Dec' above the lead; every item dated."},
   {"finding":"C1-Q7","part":"dated list","how":"The numbered list is the dated list of what is new, starting at the lead."},
   {"finding":"C1-Q13","part":"my town","how":"'Find your town' in the nav row."},
  ]+COMMON_ANS,
  first_screen={"390":["sites bar (one row)","wordmark","nav row","edition heading: Week 49, 7 stories, nothing new since 1 Dec","1: lead with locator map, figure 40 years, checked-by label","2: start of the next story"],
                "1280":["sites bar","wordmark, strap","nav row","edition heading","1: lead with standfirst, locator map, figure","2 to 3 of the list","'The week in numbers' panel (7 stories, 19 references, contracts, tourist nights, Lagos listings)"]},
  keeps=["v3.2's weekly rules: 'This week so far' in Lisbon time, lead rule, empty-week fallback","'This week in numbers' and the cleared data figures","Earlier weeks, map, How we made this"],
  drops_or_moves=["The broadsheet second rank and region fronts on the home (regions stay one click away)","The data band becomes the side panel","The masthead date row and buttons"],
  risks=["A short week (one or two stories) makes a thin home; v3.2's 'No stories yet this week. Last week follows.' must read well","Numbering can read as a ranking; it is newest-first in home.order","Least like a newspaper front, most like a newsletter: a bigger change for readers who know the site"],
  for_build=["Gate: strap under the wordmark (phone) as for A","Sites bar label as for A","Numbered list: home.order filtered to this week, already in the build","An end line wording for the Editor"]),
 dict(id="c-town-by-town",name="Town by town",
  idea="Place first: the lead, then Portugal as a map (desktop, left) and a list of regions, each with its stories this week, its newest story and its own figures; the data sits with the place it is about.",
  for_reader="Where in Portugal the news is, and a way straight into my region.",
  answers=[
   {"finding":"C1-Q1","part":"masthead","how":"Wordmark, strap and date in one row: header 127 px (phone), 103 px (desktop)."},
   {"finding":"C1-Q2","part":"lead","how":"Lead headline at 163 px (phone) and 138 px (desktop)."},
   {"finding":"C1-Q3","part":"picture","how":"Phone: locator map in the lead (262 px). Desktop: the map of Portugal with this week's towns (155 px); a reviewer may judge whether a front-wide map counts as a story picture."},
   {"finding":"C1-Q4","part":"between header and lead","how":"Nothing."},
   {"finding":"C1-Q5","part":"nav rows","how":"Phone: the sites bar only; regions come as chips after the lead."},
   {"finding":"C1-Q6","part":"freshness","how":"'Updated 6 Dec 2026 · nothing new since 1 Dec · week 49: 7 stories in 3 regions and Portugal-wide' under the lead; region rows dated."},
   {"finding":"C1-Q7","part":"dated list","how":"Partly: each region row shows its newest story with a date, and 'By week' lists come lower; there is no single 'Latest' column."},
   {"finding":"C1-Q13","part":"my town","how":"'Find your town' in the header and region chips with counts after the lead (R2: the regional papers make the region the main way in)."},
  ]+COMMON_ANS,
  first_screen={"390":["sites bar (one row)","wordmark, date, Find your town, Follow","lead with locator map, figure 40 years, checked-by label","freshness and week count","region chips with counts","first region rows"],
                "1280":["sites bar","wordmark, strap, date, Find your town, Follow","map of Portugal with towns (filled this week, ring earlier, dashed none yet)","lead with standfirst, figure, checked-by label","freshness and week count","region rows: Norte, Centro, Lisboa e Vale do Tejo, Alentejo, start of Algarve and Madeira"]},
  keeps=["The map and the region fronts (v3, v4), moved to the top","Region colours as rules and markers only","All cleared figures, now under their regions"],
  drops_or_moves=["Separate data band (figures move into region rows; a list of all data stays lower)","Second rank of four","Region nav row (the map and chips replace it)"],
  risks=["Reads as a directory more than a news front; Q7 only partly","Regions with nothing new (Madeira, Norte this week) sit in the first screens","Contracts figure covers two regions and shows twice","The map is a schematic outline: reviewers may not count it as a picture"],
  for_build=["A data-to-region mapping (contracts: Lisboa e Vale do Tejo and Algarve; tourism and Lagos: Algarve) in build/data.mjs","Region rows: newest story and counts, already computed for the region fronts and /sources/","Map: build/map.mjs, larger and sticky on desktop","Gate: strap under the wordmark (phone) as for A; sites bar label as for A"]),
]
MAP={"C1-Q1":["R1-F2","R2-F3"],"C1-Q2":["R1-F1","R2-F1"],"C1-Q3":["R1-F4","R2-F2"],"C1-Q4":["R1-F3","R2-F8"],"C1-Q5":["R1-F2"],"C1-Q6":["R1-F5","R2-F6"],"C1-Q7":["R2-F9"],"C1-Q8":["R1-F8","R2-F4","R2-F5"],"C1-Q9":["R1-F7","R2-F7"],"C1-Q10":["R1-F6"],"C1-Q11":["R1-F3","R2-F8"],"C1-Q12":["R1-F2"],"C1-Q13":[]}
for o in O:
    o["answers"]=[dict(a, findings=[a["finding"]]+MAP.get(a["finding"],[])) for a in o["answers"]]
for o in O:
    o["measures"]=meas(o["id"]); o["c1_self_score"]={"by":"design lane (own reading, not a review)","items":SC[o["id"]],"total":score(o["id"]),"out_of":14,"must_items_passed":all(SC[o["id"]][q]=="pass" for q in ["Q2","Q3","Q8","Q10"])}; o["files"]=files(o["id"])
doc={"task":"D1","lane":"design","agent":"cl-3.promptugal.design@dinis","updated":"2026-12-06T13:30Z",
 "based_on":{"R1":"b477378","R2":"db4b012","C1":"71902cc","site":"PrompTugal/PrompTugal__News__Website dev 205886b (content.lock.json: stories Editor c0efb78, data News__Data 3c2e479)",
   "finding_ids":"answers[].finding is the C1 item; answers[].findings lists it with the R1 and R2 ids behind it (research/findings.json, fe8acbc). Section names in the how text are the R1 notes and R2 summary as they were at b477378 and db4b012."},
 "brand":{"wordmark":"build/assets/brand/promptugal-wordmark-light.svg and -dark.svg, inline, unchanged","sha256_light":"5cab10c4bb6655389f398c9d581a7ca13a13d0681e808c19529059cabb232117","sha256_dark":"160337aea8516c8cded87dbf7fc5ad65c4f78890e11888bcf042109082a47787","note":"The conductor is asking account 6 whether a newer 'brand identity v2.0' file exists."},
 "viewports":{"390":"390 x 844","1280":"1280 x 800"},
 "options":O,
 "baseline":{"id":"live","name":"The live home (v4 A Broadsheet)","measures":{"390":{"header_bottom_px":429,"lead_story_top_px":1564,"first_picture_top_px":2019,"page_height_screens":13.8},"1280":{"header_bottom_px":328,"lead_story_top_px":971,"first_picture_top_px":1406,"page_height_screens":7.9},"html_kb":54},"c1_score":{"total":4.5,"out_of":14,"source":"C1 worked example"},"source":"R1 notes and R2 summary table"},
 "open_for_dinis":["Photographs: R2 pattern 2 says strong fronts lead with a picture; the site has no rights-cleared photographs, so every option uses maps and figures. Photographs would need a source cleared by cl-6.rights (and C2PA for any AI image).","Which option, or which parts of each."]}
json.dump(doc,open(f'{D}/options.json','w'),ensure_ascii=False,indent=1)
print('ok',[ (o['id'],o['c1_self_score']['total']) for o in O])
