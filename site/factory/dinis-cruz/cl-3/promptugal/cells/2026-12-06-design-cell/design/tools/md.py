import json
D='/home/user/Site__Agent__Conductor/site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/design/D1'
doc=json.load(open(f'{D}/options.json'))
L=["# D1: three home layouts for promptugal.news","",
"By cl-3.promptugal.design@dinis, 6 Dec 2026, about 13:10 UTC. Answers R1 (b477378), R2 (db4b012) and C1 (71902cc) in the cell folder. Data for the cell's pages: `options.json` (shape in `../README.md`). Each option's folder has `mock.html` (static, no script, nothing loaded from elsewhere), full-page PNGs at 390 and 1280 in light and dark, and first-screen crops.","",
"Finding ids: each part names its C1 item (C1-Q1 to C1-Q14) and the R1 and R2 findings behind it (R1-F1 to R1-F8, R2-F1 to R2-F9; research/findings.json).","",
"**What all three do**, because R1, R2 and C1 point the same way: the lead story and a picture inside the first screen; a phone header of about 120 px; the six data boxes out of the way of the lead; a freshness line next to the lead; every card dated; and the site's strengths kept (no advert, no wall, about 75 KB, no script). The wordmark is the live file, unchanged, and every headline and figure is what promptugal.news publishes today.","",
"**How they differ** is the idea of what the home is for: A, today's news (a front page); B, this week's edition (a finite list); C, Portugal by place (a map and regions).","",
"## Side by side (measured in Chromium on the mocks, as R1 measured the live home)","",
"| | Live (R1) | A, The front page | B, The week | C, Town by town |","|---|---|---|---|---|"]
opts=doc["options"]; b=doc["baseline"]["measures"]
def row(label,key,w):
    return f"| {label} | {b[w][key]} | "+" | ".join(str(o['measures'][w][key]) for o in opts)+" |"
L+= [row("Header bottom, phone (px)","header_bottom_px","390"),row("Header bottom, desktop (px)","header_bottom_px","1280"),
     row("Lead headline, phone (px)","lead_story_top_px","390"),row("Lead headline, desktop (px)","lead_story_top_px","1280"),
     row("First picture, phone (px)","first_picture_top_px","390"),row("First picture, desktop (px)","first_picture_top_px","1280"),
     row("Page height, phone (screens)","page_height_screens","390"),row("Page height, desktop (screens)","page_height_screens","1280"),
     f"| HTML (KB) | {b['html_kb']} (plus 45 KB of images) | "+" | ".join(str(o['measures']['html_kb']) for o in opts)+" |",
     "| Scripts, outside requests | 1 tap handler, 4 requests | 0, 0 | 0, 0 | 0, 0 |",
     f"| C1 score (of 14) | 4.5 (C1 worked example) | "+" | ".join(f"{o['c1_self_score']['total']} (own reading)" for o in opts)+" |",""]
L+=["The C1 scores for the options are the design lane's own reading, not a review; V2 (ChatGPT) scores them independently. The pictures in all three are locator maps or the map of Portugal, not photographs: the site has none cleared for use (see 'Open for Dinis').",""]
for o in opts:
    f=o["files"]; rel=lambda p:p.replace("design/D1/","")
    L+=[f"## {o['id'][0].upper()}. {o['name']}","",f"**Idea:** {o['idea']}","",f"**For the reader:** {o['for_reader']}","",
        f"![{o['name']}, phone, first screen]({rel(f['390_fold'])}) ![{o['name']}, desktop, first screen]({rel(f['1280_fold'])})","",
        f"Full pages: [390 light]({rel(f['390_light'])}), [390 dark]({rel(f['390_dark'])}), [1280 light]({rel(f['1280_light'])}), [1280 dark]({rel(f['1280_dark'])}); mock: [{rel(f['mock'])}]({rel(f['mock'])}); notes: [{rel(f['notes'])}]({rel(f['notes'])}).","",
        "| Part | Finding | What it does |","|---|---|---|"]
    L+=[f"| {a['part']} | {', '.join(a['findings'])} | {a['how']} |" for a in o["answers"]]
    L+=["","**Keeps:** "+"; ".join(o["keeps"])+".","","**Drops or moves:** "+"; ".join(o["drops_or_moves"])+".","",
        "**Risks:** "+"; ".join(o["risks"])+".","","**For account 6 to build it:** "+"; ".join(o["for_build"])+".",""]
L+=["## Open for Dinis","",*[f"- {x}" for x in doc["open_for_dinis"]],
"- The wordmark: the mocks use the file the live site serves; the conductor is asking account 6 whether a newer 'brand identity v2.0' file exists.","",
"## Checks run on every mock","",
"- No sideways scroll at 390 (scrollWidth equals clientWidth), no script, no request beyond the page itself, light and dark both rendered.",
"- Contrast by calculation on the live tokens: body ink on background 16.5:1 (light) and 15.5:1 (dark); secondary text 6.5:1 and 7.9:1. Region colours are used as text only for large figures (30 px and up, bold), at 3.4:1 to 5.0:1, which meets AA for large text.",
"- Under the build's 100 KB home limit (75 to 79 KB each, the two inline wordmarks being 31 KB of that).",
"- Content as published on 6 Dec 2026: stories from Editor c0efb78 (sha256 92259def..., matching content.lock.json at PrompTugal__News__Website 205886b); data figures, strap and 'How we made this' copied from the live home. The video poster is the site's own (build/assets/showreel-poster.webp), inline. Nothing invented; labels such as 'Find your town' and 'Follow (feed)' are wording proposals.",""]
open(f'{D}/summary.md','w').write("\n".join(L))
for o in opts:
    N=[f"# D1 option {o['id'][0].upper()}: {o['name']}","",o["idea"],"",
       "## First screen","",f"- Phone (390 x 844): "+"; ".join(o["first_screen"]["390"])+".",f"- Desktop (1280 x 800): "+"; ".join(o["first_screen"]["1280"])+".","",
       "## C1, own reading (not a review)","","| "+" | ".join(o["c1_self_score"]["items"].keys())+" |","|"+"---|"*14,"| "+" | ".join(o["c1_self_score"]["items"].values())+" |","",
       f"Total {o['c1_self_score']['total']} of 14; all MUST items passed: {'yes' if o['c1_self_score']['must_items_passed'] else 'no'}.","",
       "## Keeps","",*[f"- {x}" for x in o["keeps"]],"","## Drops or moves","",*[f"- {x}" for x in o["drops_or_moves"]],"",
       "## Risks","",*[f"- {x}" for x in o["risks"]],"","## For account 6","",*[f"- {x}" for x in o["for_build"]],"",
       "Made with ../../tools/ (gen.py, shoot.js); see ../summary.md for the side-by-side.",""]
    open(f"{D}/{o['id']}/notes.md","w").write("\n".join(N))
print('done')
