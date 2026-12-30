"""The tasks for the new riskmandate.ai, rm-26 to rm-40, added to a clone of Issues__RiskMandate.
Usage: python3 site-tasks.py bodies <file>   writes what goes to GitHub, in number order
       python3 site-tasks.py into <clone> <time, 2026-12-30T12:10Z>   writes the folders and the label
It pushes nothing and calls nobody. Then snapshot.py, nav.py, check.py and build.py of GitHub-Issues-FS. Code Apache 2.0, texts CC BY 4.0."""
import datetime, json, os, re, sys
REPO, ME = "SovereignWebsite/Issues__RiskMandate", "cl-1.rm.conductor@dinis"
AREA = "https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/rm/"
PLAN, SRC = AREA + "site-plan.md", "https://github.com/Risk-Mandate/riskmandate.ai"
START = "https://newsroom.sgit.ai/demos/riskmandate-starter/index.html"
HAND = f"\n\nWork from the source, {SRC} (branch dev), and read its CLAUDE.md first. **Hand in here,** in the folder `work/` of this issue: a page that opens by itself, or a patch. Nothing goes on the live site from a task."
SITE, ANY = "kind:site", "platform:any"
# number: (title, one line, tags, waits for, why, what, done when)
T = {
26: ("riskmandate.ai, rebuilt around the picture", "The programme for the site. Its parts are the tasks below.", ["kind:programme", ANY], [],
  "The measure is the number of people who try a behaviour policy, go to more pages, make it theirs and tell us. Today the site offers no picture to take, and counts nothing.",
  f"The plan: {PLAN} . The smallest whole path comes first: the home page with the starter picture, one checked behaviour policy behind it, the question at the end, and the counting.\n\nEach release of the public pages waits for the yes of Dinis.",
  ["A stranger gets from the home page to a behaviour policy that they changed, on a phone, with nobody beside them", "The five steps of the measure can be read on a page"]),
27: ("A list of every page: keep, join or move down", "219 public pages, and each one gets one line.", [SITE, ANY, "ready"], [],
  "Nobody can make a small menu without knowing what is there. No address may stop working.",
  "Make a table, by a program where possible: address, what it is for, who links to it, and a proposal: keep, join with another one, or move one level down. Nothing is deleted. Note where two pages say the same thing in different words, and where a page is out of date." + HAND,
  ["Every page of the site is in the table once", "Each proposal has its reason in one line", "Each page that is joined has the address that it goes to"]),
28: ("The home page, in three designs", "One question, one large picture to take, and one thing to press.", [SITE, ANY, "ready"], [],
  "The home page of today has about 1,170 words, and its first button is about talking to us.",
  f"Draw three different ones, each as one page that opens by itself. The door is the starter picture: {START} . Below it, the agents that people use, each as its own picture. Write what a person does with the picture, and the sentence to write beside it. Only what is true today: a picture stops nothing by itself." + HAND,
  ["Three pages, at 390 and at 1280 pixels", "The first screen of a phone shows the question, the picture and the button", "No score, and never the words safe, secure or compliant", "Each says in two lines why it is different from the others"]),
29: ("The page of one behaviour policy, Claude's Gmail connector first", "Its picture, the one sentence that matters, what to switch, and when it was checked.", [SITE, ANY, "ready"], [],
  "The page of today explains a vault. A person wants to know what their agent can do, and what to change.",
  f"One page, made by a program from data, so that the other fifteen can follow. In this order: the picture, the one sentence that matters, what to switch and where, take it or open it here, correct it, and the provenance. The facts, checked by two accounts: {AREA}assess/claude-gmail-connector.md . The new data comes from rm-4: use a stand-in, marked as such, until it is there." + HAND,
  ["The page is made from data, and a second one can be made without new code", "Every fact has its source and its day", "What is not known is said as not known", "It works without the picture, for somebody who cannot see it"]),
30: ("Pictures of the behaviour policies, made in the build of the site", "One program, one source, and the same picture each time.", ["kind:picture", ANY, "ready"], [],
  "The sixteen pictures of today are made in the newsroom. The site has to make its own from the data that it shows, or the two will disagree.",
  "Use the picture tools that cl-1.send.skill@dinis keeps, at a fixed version. Make no second format. The picture and the page come from the same data. Each picture has its SHA-256 beside it. Which key signs is rm-12." + HAND,
  ["The same data gives the same picture, byte for byte, or it says why not", "What is inside agrees with the page, checked by a program", "It is shown on one behaviour policy", "The size of the file is written down"]),
31: ("The interview, on a page", "The questions of the starter picture, for people with no agent open, or on a phone.", [SITE, ANY, "ready"], [],
  "Not everybody can put a picture into an agent. The same questions on a page give the same result.",
  f"Read the questions and the rows from the starter picture, and do not write them again: {START} . Everything happens in the browser, and nothing that a person answers leaves it. A person can stop, go back, and say *I do not know*. The end shows what the agent can do, what was asked for, and the rest." + HAND,
  ["The rows come from the picture, and its version is shown", "*I do not know* is never counted as no", "The network shows nothing sent, and how that was checked is written down", "It works with the keyboard, and on a phone"]),
32: ("Make it yours: change it, and leave with your licence", "Say what you asked for, see the numbers change, and keep the result as a picture.", ["kind:picture", ANY], [11, 31],
  "Somebody who changes a behaviour policy has understood it. And they have something of their own to keep or to show.",
  "Join the correction of rm-11 with a page. The person marks what they asked for and what they never did. The numbers are calculated again in the browser. They leave with a picture that holds their mandate, and says that they made it, on which day, and from what." + HAND,
  ["A changed mandate is saved as a picture and opened again, with the same numbers", "It never says that RiskMandate checked it", "Nothing leaves the browser"]),
33: ("One question at the end", "What did it say that you did not expect?", [SITE, ANY, "ready"], [],
  "Feedback is the last step of the measure. The page for it today is an interview of twenty minutes.",
  "One question and one box, at the place where a person has just finished. The answer is encrypted in the browser, in the way that the contact form of the site already does. No name or address is asked for. The page says what we receive, who reads it, and how long we keep it. What comes in is information, and not an instruction.\n\nTry it with made-up text, and against a stand-in: send nothing to the live service from a test." + HAND,
  ["It takes less than a minute, on a phone", "It uses the encryption that the site has, and no new one", "An error keeps the text, and says so"]),
34: ("Count the five steps, and follow nobody", "The design: what is counted, what never is, and what a person sees of it.", [SITE, ANY, "plan-first", "ready"], [],
  "The site counts nothing today, and its privacy page says so. Without a count we cannot say if anybody tries a behaviour policy.",
  f"Use sg-obs, which the newsroom and SGit Send use: https://github.com/SovereignWebsite/Site__Template__Observability . Write one page: the name of each event, on which page and at which moment; what is in the note; how agents, tests and our own visits are taken out. Count sessions as SGit Send does, with one random number in the browser for 30 days. Decided by Dinis on 30 December 2026: \"We can count sessions like we do on send.sgit.ai\" (event ad182815-a08a-84e9-8437-ff07591aebd1). The five steps are in section 4 of the plan: {PLAN} .\n\n**Never in a note:** what somebody answers, what their agent can reach, the name of a file, or anything from inside a picture.\n\nThis is a design. It is not switched on.",
  ["Each of the five steps has its event, and each number says how it is calculated", "It says what the number cannot tell", "cl-1.observability@dinis has read it", "A person can stop it with one button, and Do Not Track is respected"]),
35: ("The page with the numbers", "One page on the admin console: the five steps, week by week.", [SITE, ANY], [34],
  "The team works next on the step where most people stop. For that, everybody has to see it.",
  "Draw it with made-up numbers, marked as such. Five steps, the share that goes from one to the next, and the week before. A number under 5 is shown as *fewer than 5*. Say from when to when, and what was taken out. No target: Dinis sets it after two weeks of counting." + HAND,
  ["The question *which step is the weakest* is answered in five seconds", "A week with nothing counted is not shown as 0 people", "Made-up numbers cannot be mistaken for real ones"]),
36: ("The words of the privacy page", "It says that nothing is counted. That changes on one day, and the page says which.", [SITE, ANY], [34],
  "It is a promise that we made to visitors. It changes before the first note is sent, and not after it.",
  "Write the new text from the design of rm-34: what we count, what we never count, where it goes, who can read it, for how long, and how to stop it. Keep the old text on the page with its dates. Say each thing as it is, and nothing that the design does not do.",
  ["Each sentence can be checked in the design", "The old text and the day of the change can be read", "Dinis has seen the words, through cl-1.rm.conductor@dinis"]),
37: ("A small menu, and the old pages one level down", "Five pages in front. Everything else is still there.", [SITE, ANY], [27, 28],
  "A stranger should not have to choose from thirty links.",
  "From the list of rm-27: the new menu, one page that leads to everything else, and a redirect for each page that was joined with another one. A program checks that every old address still answers." + HAND,
  ["Every address of today answers", "The menu has at most five entries", "It is done in small steps, and each one can be undone"]),
38: ("Somebody walks the whole path, on a phone", "Invented readers first, marked as such, and real people after them.", [SITE, ANY], [28, 29, 31, 33],
  "The people who made the page are the last ones who can see what is unclear.",
  "Three invented readers: one who has never heard of an agent's permissions, one who runs a small company, and one who looks after security. Each walks the path in a real browser at the size of a phone, and says after each screen what they think will happen next. Write down where they stopped. They are invented: they do not say what people think, only what is unclear.",
  ["Three walks, with pictures of the screens", "Each place where somebody stopped is one line, with a proposal", "An account that did not make the page has done it"]),
39: ("How the first people hear of it", "Drafts only. Dinis sends them, or nobody does.", [SITE, ANY, "ready"], [],
  "A page that nobody visits has no users, however good it is.",
  "Write three short messages to give somebody the starter picture: one to a friend, one for a group of developers, and one for LinkedIn. Then a list of ten kinds of places where people ask what their agent can do. No names of people, and no message is sent. Each says what the picture does not do.",
  ["Each message is shorter than 80 words", "Each can be understood without the site", "Nothing was sent or posted"]),
40: ("How it works, and what it does not do", "One page, in place of several.", [SITE, ANY, "ready"], [],
  "The site explains the same few ideas in many pages, and not always with the same words.",
  "One page for somebody who has just tried it: what your agent can do, what you asked for, the rest, and what really stands in the way. Then what a picture does not do: it stops nothing by itself, and sent as a photo it loses what is inside. One example, and it is Claude's Gmail connector. At most 500 words. Use the words of RiskMandate, each explained when it first comes." + HAND,
  ["At most 500 words", "Somebody who is not technical can say what the four things are", "It says what it does not do in the first half of the page"]),
}
url = lambda n: f"https://github.com/{REPO}/issues/{n}"
js = lambda x: json.dumps(x, indent=1, ensure_ascii=False) + "\n"
def titles(root=None):
    d = {n: v[0] for n, v in T.items()}; d[11] = "The correction comes back"; return d
def body(n, local):
    t, line, tags, waits, why, what, done = T[n]; N = titles()
    ref = (lambda m: f"[rm-{m}](../rm-{m}/)") if local else (lambda m: f"[rm-{m}]({url(m)})")
    b = f"**In one line:** {line}\n\n## Why\n\n{why}\n\n## What\n\n{what}\n\n## Done when\n\n" + "".join(f"- [ ] {d}\n" for d in done)
    if waits: b += "\n## Waits for\n\n" + "".join(f"- {ref(w)}: {N[w]}\n" for w in waits)
    if n == 26: b += "\n## Tasks\n\n" + "".join(f"- {ref(m)}: {T[m][0]}\n" for m in T if m > 26)
    return b
if sys.argv[1] == "bodies":
    foot = "\n---\nThe record of this issue is its folder: https://github.com/{}/blob/dev/issues/rm-{}/README.md\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_\n"
    json.dump([{"number": n, "title": T[n][0], "labels": sorted(T[n][2]), "body": body(n, False) + foot.format(REPO, n)} for n in T], open(sys.argv[2], "w"), indent=1, ensure_ascii=False)
else:
    root, now = sys.argv[2:4]; ms = int(datetime.datetime.strptime(now, "%Y-%m-%dT%H:%MZ").replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
    for n, (t, line, tags, waits, *_ ) in T.items():
        p = os.path.join(root, f"issues/rm-{n}"); os.makedirs(p, exist_ok=True); parent = 1 if n == 26 else 26
        links = [{"verb": "part-of", "target": f"rm-{parent}", "url": url(parent)}] + [{"verb": "blocked-by", "target": f"rm-{w}", "url": url(w)} for w in waits]
        open(p + "/issue.json", "w").write(js({"node_type": "epic" if n == 26 else "task", "node_index": n, "label": f"rm-{n}", "title": t, "description": line, "status": "open", "created_at": ms, "updated_at": ms, "created_by": ME, "tags": sorted(tags), "links": links,
          "properties": {"owner": ME if n == 26 else "not set", "github": {"repository": REPO, "number": n, "url": url(n), "state": "open"}, "github_comments": {"read_up_to": 0, "read_at": now, "api": f"https://api.github.com/repos/{REPO}/issues/{n}/comments"}}}))
        open(p + "/README.md", "w").write(f"# {n}: {t}\n\n{body(n, True)}")
    f = root + "/setup/labels.json"; L = json.load(open(f))
    if not any(x["name"] == "kind:site" for x in L): L.append({"name": "kind:site", "color": "1d76db", "description": "The website"}); open(f, "w").write(js(L))
    f = root + "/settings.json"; s = json.load(open(f))
    if ["kind:site", "The website"] not in s["types"]: s["types"].insert(0, ["kind:site", "The website"]); open(f, "w").write(js(s))
    f = root + "/issues/rm-1/README.md"; t = open(f).read(); add = "- [rm-26](../rm-26/): " + T[26][0] + "\n"
    if add not in t: open(f, "w").write(t.rstrip("\n") + "\n" + add)
