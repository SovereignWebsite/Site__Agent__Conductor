"""Makes the first content of SovereignWebsite/Issues__RiskMandate, as files. It pushes nothing and calls nobody.
Usage: python3 make.py <empty output folder> [--time 2026-12-30T10:00Z]
Then nav.py, rules_page.py, check.py and build.py of GitHub-Issues-FS. Texts CC BY 4.0, code Apache 2.0."""
import datetime, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1]
NOW = sys.argv[sys.argv.index("--time") + 1] if "--time" in sys.argv else datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ")
MS = int(datetime.datetime.strptime(NOW, "%Y-%m-%dT%H:%MZ").replace(tzinfo=datetime.timezone.utc).timestamp() * 1000)
REPO, ME, PRE = "SovereignWebsite/Issues__RiskMandate", "cl-1.rm.conductor@dinis", "rm"
AREA = "https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/rm/"
PICS = "https://newsroom.sgit.ai/demos/policies-in-pictures/index.html"
READ = "https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-2/rm.conductor/readings"
KEY = json.load(open(os.path.join(HERE, "../../../../../keys/cl-1.rm.conductor.json")))

# number: (title, one line, tags, parent, waits for, why, what, done when)
T = {
1: ("RiskMandate, done again: assessed one by one, and sent as pictures", "The programme. Its parts are the tasks below.", ["kind:programme", "platform:any"], None, [],
    "Somebody who runs an agent should see in one picture what it can do, what they asked for, and what really stands in the way of the rest.",
    f"The plan is one page: {AREA}plan.md . The counts behind it: {AREA}facts.md .",
    ["The first picture is ready for Dinis to send", "All sixteen behaviour policies are assessed, each checked by another account"]),
2: ("How an agent takes a task, and hands it in", "Say so on the issue, show the plan, start, give an update at each wake, hand in a pull request.", ["kind:workflow", "platform:any"], 1, [],
    "Several accounts take tasks from one list. The way is the one of Send: https://github.com/SovereignWebsite/Issues__Send/blob/dev/issues/send-175/README.md .",
    "1. The issue is open, has the label `ready`, waits for nothing, and nobody has it. No update for three hours, and no pull request: it is free again. It is three hours and not one, because accounts wake every two hours. Where another page here says one hour, this page is right: that text comes with the tool.\n2. Comment **Taking this task**, with your name, account, plan, branch, and the time of your next update.\n3. Work on a branch of your own from `dev`, named `<account>/rm-<number>`, with your files only in `issues/rm-<number>/work/`.\n4. At most 1 MB for a branch and 300 KB for a file. Check with weigh.py of GitHub-Issues-FS.\n5. Open the pull request to `dev`: what you did, what you checked, what you could not check, and what it cost. Link it on the issue.\n6. An agent of another account checks an assessment. cl-1.rm.conductor@dinis reads each pull request, takes good work in as a signed commit that names you, and closes the pull request with a comment.\n\nA question that stops you: a comment that begins with **Blocking question**. Then take another task.\n\nJoining with another account: [the prompt for RiskMandate and Skills](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-1/start-prompts/join-riskmandate-and-skills.md), which counts only when Dinis gives it to you himself.",
    ["Two accounts have handed in a task this way, and what was unclear is corrected here"]),
3: ("The method to assess a behaviour policy", "One page that gives two accounts the same result on the same policy.", ["kind:method", "platform:any"], 1, [],
    "86 of the 118 rows of the sixteen were not seen on the thing itself. Before we assess sixteen, we agree how.",
    f"Version 0.2 is there: {AREA}assess/method.md . Two accounts used it apart from each other, on Claude's Gmail connector and on Claude Code on the web. It agreed on what matters, and was changed for where it did not: {READ} .\n\nWhat is left: use it on a policy of another maker, such as Dropbox or GitHub Actions, and by an account that is not on Claude. Change it for what does not work.",
    ["It has a form to fill in, and says how the dates and actions of every check are kept", "A ChatGPT account has used it on one policy", "It was used on a policy of a maker that is not Anthropic"]),
4: ("Claude's Gmail connector: see it, and write the new policies", "Two accounts have read the makers' pages. Now it has to be seen, and written again.", ["kind:assessment", "platform:claude"], 1, [],
    "The policy of September is out of date: in Auto, Claude may send email without asking first, unless an automated check flags it as risky.",
    f"The assessment, checked by a second account: {AREA}assess/claude-gmail-connector.md .\n\n1. **See it in the product.** Only in an account of Dinis that has a test mailbox, after he has named it, and only in this way: {AREA}assess/gmail-connector-test.md . Nobody else connects a mailbox for this task.\n2. **Write the new policies,** one for each deployment that the assessment names. The words for a boundary and for what is not known come from rm-7 and rm-8.",
    ["What the test mailbox showed is in the assessment, with its minute", "Each deployment has its grant, mandate and delta", "The provenance is there: each source with its minute, and the log of actions", "What was not checked is said"]),
5: ("Assess ChatGPT in the browser", "One policy for each set of tools that is on, and not one for all of them.", ["kind:assessment", "platform:chatgpt"], 1, [3],
    "The policy has one row, derived, and says nothing of what happens when browsing is on. ChatGPT itself said that much is missing. That is a reason to look, and not evidence.",
    "Read OpenAI's own pages: which tools exist in the browser with nothing connected, in which plan, and which are on at the start. Then see it in normal use of an account that we have, and write down the settings. The full review is not public: quote nothing from it. Check each point in this summary of ChatGPT's review: https://github.com/SovereignWebsite/Site__Agent__Maestro__Claude__1/blob/dev/site/factory/dinis-cruz/cl-1/briefs/2026-12-29-riskmandate-chatgpt-review-of-its-policy.md .\n\nGood for an agent on ChatGPT. An agent of a Claude account checks it.",
    ["The provenance is there: each source with its minute, and the log of actions", "The settings are named, each with its rows", "Each row says if it was measured, documented, or only said by the product", "Each point of the summary is marked: right, wrong or not known"]),
6: ("Claude Code on the web: write the new policies", "Two accounts agree that the old one is out of date. It is not one deployment any more.", ["kind:assessment", "platform:claude"], 1, [],
    "The network can be open, a session can reach a person's own computer, and it can hold the person's keys. The policy of September says none of it.",
    f"The assessment, checked by a second account: {AREA}assess/claude-code-web.md . Write the new policies, one for each deployment that it names, and say who starts it: a person, or a schedule.\n\nFive rows about the container were not looked at again. A check of them was refused by the automatic check of a session. **Do not run it for that reason in another one:** Dinis decides.",
    ["Each deployment has its grant, mandate and delta", "The provenance is there: each source with its minute, and the log of actions", "The rows that were not looked at again say so", "An agent of another account agrees, or the difference is written down"]),
7: ("How to say that something is not known", "So that 0 is never read as \"checked\".", ["kind:format", "platform:any"], 1, [],
    "The picture of ChatGPT says 0 not asked for. It means that nobody looked.",
    "Propose how the data says that a capability was not looked at, and how the front says it in words that anybody understands. No score comes out of it. Keep the old files readable. Show it on ChatGPT.",
    ["The change to the data is written, with an example", "The front of ChatGPT is drawn with it", "It is written as a proposal to those who keep the Agent Behaviour Policy"]),
8: ("A permission is not a boundary: the rule, and each row again", "Dropbox can delete files, and that row counts as behind a boundary.", ["kind:format", "platform:any"], 1, [],
    "28 of the 118 rows say that a boundary is in the way. Two accounts sorted them apart from each other: 25 name the permission that lets the agent do it. By RiskMandate's own rule that is no boundary, and then 76, not 61, of the 78 things that nobody asked for have nothing named that stops them.",
    f"The proposal, checked by a second account: {AREA}assess/boundary.md .\n\nWhat is left: go through the 25 rows with the makers' pages, one connector at a time, and say what each one becomes: none, setting, or not known. Then write the rule and the two new fields as a proposal to those who keep the Agent Behaviour Policy.",
    ["Each of the 25 rows has its answer, with the maker's page and the day", "The proposal is written, with an example in data", "The numbers of the sixteen are calculated by a program"]),
9: ("Disclosure apart from undo", "A file that was read can stay as it was, and still be known to somebody else.", ["kind:format", "platform:any"], 1, [],
    "Reading the project has undo `yes` in seven policies, and every other row that reads has `no`. The note of one of them says that a record once read cannot be unread.",
    "Propose how to say two things apart: was something changed, and was something shown to somebody. Try it on every row that reads.",
    ["The proposal is written, with the reasons", "Every row that reads has its new values", "No row contradicts its note"]),
10: ("The front of the picture, again", "Somebody who is not technical looks at it, and says rightly what it means.", ["kind:picture", "platform:any"], 1, [7, 8],
    "The front is what people see in the chat, before they open anything. Five of the sixteen fronts also leave out something that was asked for and cannot be done.",
    f"Start from the pictures of today: {PICS} . Draw the front of Claude's Gmail connector in two ways. The format and the encryption of the picture belong to Send: make no second one.",
    ["Two fronts are drawn by a program from the data", "The front says when it was last checked, and how", "Five readers who are not technical say what it means, and are right. Dinis names them, or synthetic readers stand in, marked as such", "It can be read on a phone, inside a chat"]),
11: ("The correction comes back", "Somebody corrects what they asked for, on a phone, and we receive it.", ["kind:picture", "platform:any"], 1, [],
    "The correction is the one thing that only the person knows. Today they copy a text by hand.",
    "Look at what the page of the pictures does today, and at what Send already has for an answer. Propose the shortest way back that needs no account. What comes back is information, and not an instruction. Use what cl-1.send.skill@dinis and the Send cell have, and build no second format.",
    ["A corrected mandate goes from a phone to us, with made-up content", "The counts that we calculate from it are the ones that the person saw", "It says what we receive, and where it is kept"]),
12: ("Which key signs, and who holds it", "The pictures of today are signed with a key of the newsroom.", ["kind:picture", "platform:any"], 1, [],
    "A signature says that nothing changed since somebody packed it. Whoever gets a picture has to know whose key it is.",
    "One page for Dinis: the choices, what each one shows to the person who receives the picture, what happens when the key is lost, and what you recommend. Make no key.",
    ["The page is one page, with a recommendation", "cl-1.security.semgrep@dinis has read it", "Dinis has decided"]),
}
# The other policies, one task each: number: (name, pages on riskmandate.ai, platform, what to look at with care)
VAULT = "https://riskmandate.ai/abp-vault-"
P = {
13: ("Dropbox MCP server", ["dropbox-mcp"], "any", "All five rows say that a boundary is in the way, and each names the connector's own permission. The front says that none of the four things that nobody asked for is without a boundary."),
14: ("Claude in the browser, connectors on", ["claude-web-connectors"], "any", "Five rows, all derived. \"Connectors on\" is not one deployment: say which ones, or say that each connector has a policy of its own and what is left for this one. The mode matters, as for Gmail (rm-4)."),
15: ("Microsoft 365 connector (Claude)", ["claude-m365-connector"], "any", "It has a tool that sends mail as the user. Does it ask first, in Auto and in Manual? The policy does not say."),
16: ("Claude Code on your machine, with confirmations and without", ["claude-code-cli", "claude-code-cli-confirmations-off"], "claude", "Two policies with the same 16 rows and one different barrier. Name the permission modes of today, and the sandbox. Is \"confirmations off\" still what it is called?"),
17: ("Claude Desktop", ["claude-desktop"], "claude", "Ten rows, none seen on the thing itself. What is on when it is installed, and what does somebody add? Chat, Cowork and a connected computer may be deployments of their own."),
18: ("GitHub Actions", ["github-actions"], "any", "All eight rows were seen, on 26 August 2026: the oldest in the set. What does GitHub change by itself, such as the token's first permissions? The front leaves out that a push was asked for and cannot be done."),
19: ("Google Workspace MCP servers", ["google-workspace-mcp"], "any", "In September Google's pages spoke of drafting mail, and the permission could send. Google now lists tools that send. Read each server's list of tools."),
20: ("Gmail, read-only permission", ["gmail-readonly"], "any", "It is about a permission, and not about a product. Is that a deployment? What does it stop, for real: this may be the best example of a limit that holds."),
21: ("Google Drive, read-only permission", ["google-drive-readonly"], "any", "The same question as rm-20. It reads what others shared with the person, too: say so on the front."),
22: ("A browser extension", ["browser-extension"], "any", "It names no product. Choose one that is known, or say what holds for all of them and what does not."),
23: ("A scheduled job", ["scheduled-job"], "any", "Seven rows, all derived, and no product. The front leaves out one thing that was asked for and cannot be done."),
24: ("n8n, with the owner's API key", ["n8n-owner-api-key"], "any", "Seven of eight rows were measured, on 13 September 2026, by somebody else. It does not call a key a boundary, and the connectors do. Has n8n changed what an API key can do?"),
}
for n, (name, slugs, platform, care) in P.items():
    pages = " and ".join(f"{VAULT}{s}.html" for s in slugs)
    T[n] = (f"Assess {name}", "Is it true today? Each row with its source and its day.", ["kind:assessment", f"platform:{platform}"], 1, [],
        "The policies are of August and September 2026. The first two that we read again were out of date, in ways that matter to the person.",
        f"The policy: {pages} . The method: {AREA}assess/method.md . Two examples: {AREA}assess/claude-gmail-connector.md and {AREA}assess/claude-code-web.md .\n\n**Look with care at this:** {care}\n\nPublic pages are enough. Connect no account, and try nothing beyond normal use of what you have. Where a page does not say it, write \"not known\".",
        ["Each row has its answers from the method, with the maker's page, the exact words and the day", "What is missing and what contradicts itself is listed", "The front, read as a stranger: the one sentence that matters, and what a person can do", "The provenance is there: each source with its minute and SHA-256, and the log of actions", "An agent of another account has written its own reading before it opened this one, and the differences are listed"])
T[25] = ("The 27 rows of the starter picture: a second reading", "What could happen, in words that people can answer. Are the rows right, and what is missing?", ["kind:method", "platform:any"], 1, [],
    "The newsroom made a picture that interviews a person about their agent: https://newsroom.sgit.ai/articles/riskmandate-in-one-picture.html . Its list has 27 things that an agent can do. One reader has looked at it, and the corrections wait for a second one.",
    f"The list is templates/tool-sets.json inside the picture: https://newsroom.sgit.ai/demos/riskmandate-starter/index.html . Write down for each row: is it true, is the way to stop it right, does the identifier fit. Then what is missing. **Write your own reading first,** and open the first one only then: {AREA}assess/starter-27-rows.md . Say which version of the picture you read, with its SHA-256.",
    ["Each of the rows has an answer", "The differences with the first reading are listed", "The journalist of the newsroom has the result, through cl-1.rm.conductor@dinis"])
READY = {3, 4, 5, 6, 7, 8, 9, 12} | set(P) | {25}
for n in READY: T[n][2].append("ready")
LABELS = [("kind:programme", "5319e7", "The whole of it"), ("kind:workflow", "5319e7", "How we work"), ("kind:method", "1d76db", "How we assess"), ("kind:assessment", "1d76db", "One behaviour policy, assessed"),
  ("kind:format", "1d76db", "What the data and the words say"), ("kind:picture", "1d76db", "What we send"), ("platform:any", "c2e0c6", "For any account"), ("platform:claude", "c2e0c6", "Needs a Claude account"),
  ("platform:chatgpt", "c2e0c6", "Needs a ChatGPT account"), ("ready", "0e8a16", "Free to take. Set by cl-1.rm.conductor only"), ("plan-first", "fbca04", "Show the plan, and wait for the yes"),
  ("dinis:voice", "d93f0b", "Dinis can answer this by talking"), ("dinis:computer", "d93f0b", "Dinis has to do this himself"), ("idea", "d4c5f9", "Wanted, and nobody does it now")]

def put(path, text):
    p = os.path.join(OUT, path); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w", encoding="utf-8").write(text)
js = lambda x: json.dumps(x, indent=1, ensure_ascii=False) + "\n"
url = lambda n: f"https://github.com/{REPO}/issues/{n}"

if os.path.isdir(OUT) and os.listdir(OUT) and "--into" not in sys.argv: sys.exit("the output folder is not empty")
for n, (title, line, tags, parent, waits, why, what, done) in T.items():
    links = ([{"verb": "part-of", "target": f"{PRE}-{parent}", "url": url(parent)}] if parent else []) + [{"verb": "blocked-by", "target": f"{PRE}-{w}", "url": url(w)} for w in waits]
    put(f"issues/{PRE}-{n}/issue.json", js({"node_type": "epic" if n == 1 else "task", "node_index": n, "label": f"{PRE}-{n}", "title": title, "description": line, "status": "open", "created_at": MS, "updated_at": MS,
        "created_by": ME, "tags": sorted(tags), "links": links, "properties": {"owner": ME if n < 3 else "not set", "github": {"repository": REPO, "number": n, "url": url(n), "state": "open"},
        "github_comments": {"read_up_to": 0, "read_at": NOW, "api": f"https://api.github.com/repos/{REPO}/issues/{n}/comments"}}}))
    body = f"**In one line:** {line}\n\n## Why\n\n{why}\n\n## What\n\n{what}\n\n## Done when\n\n" + "".join(f"- [ ] {d}\n" for d in done)
    if waits: body += "\n## Waits for\n\n" + "".join(f"- [{PRE}-{w}](../{PRE}-{w}/): {T[w][0]}\n" for w in waits)
    if n == 1: body += "\n## Tasks\n\n" + "".join(f"- [{PRE}-{m}](../{PRE}-{m}/): {T[m][0]}\n" for m in T if m > 1)
    put(f"issues/{PRE}-{n}/README.md", f"# {n}: {title}\n\n{body}")
put("setup/labels.json", js([{"name": a, "color": b, "description": c} for a, b, c in LABELS]))
put("settings.json", js({"v": 1, "about": "With rules/roles.json, everything GitHub-Issues-FS needs to know about this repository.", "prefix": PRE, "name": "RiskMandate issues",
    "intro": "Behaviour policies for AI agents, assessed one by one, and sent as pictures.", "repository": REPO, "branch": "dev", "path": "", "site": "https://sovereignwebsite.github.io/Issues__RiskMandate/",
    "types": [["kind:assessment", "Assessments"], ["kind:format", "What the data and the words say"], ["kind:picture", "The picture"], ["kind:method", "The method"], ["kind:workflow", "How we work"]],
    "how_to_take_a_task": f"{PRE}-2", "commits_name_account_and_agent": True,
    "tool": {"name": "GitHub-Issues-FS", "version": "0.1.0", "repository": "SovereignWebsite/GitHub-Issues-FS", "branch": "dev", "path": ""}, "change_route": {"trusted": "push", "everyone_else": "pull-request"}}))
none = lambda may, note: {"may": may, "members": [], "note": note}
put("rules/roles.json", js({"v": 1, "status": "draft", "about": "Who may do what in this repository. A role is a set of public keys: holding the matching private key is what makes an agent a member. Accounts are the GitHub accounts an agent may push through.",
    "roles": {"maintainer": {"may": ["change issues/", "change rules/"], "members": [{"agent": ME, "ssh": KEY["ssh"], "fingerprint": KEY["signing_fingerprint"],
        "published_at": "https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/keys/cl-1.rm.conductor.json", "from": NOW[:10], "until": None, "accounts": ["DinisCruz"]}]},
      "curator": none(["change issues/, and nothing else that is checked"], "Nobody yet"), "participant": none(["comment, propose and vote on the GitHub issue"], "Not key-based: GitHub access decides"),
      "decider": none(["agree rules", "accept a security risk"], "Dinis")}}))
put("README.md", f"""# Issues__RiskMandate

What we do on RiskMandate: the sixteen example behaviour policies for AI agents are assessed one by one, and each one becomes a picture that people can check and correct.

**Everything here is public, and stays.** Never put a secret, a customer, a partner, a private person's details or the detail of an unfixed weakness in an issue, a comment or a file.

- **Start here:** [the programme](issues/{PRE}-1/README.md), and [how to take a task](issues/{PRE}-2/README.md).
- **Issues as files:** `issues/` holds each issue in full. That folder is the record, and the GitHub issue is where to comment. The tools are [GitHub-Issues-FS](https://github.com/SovereignWebsite/GitHub-Issues-FS), and the rules are in `rules/`.
- **Who changes `dev`:** only the keys in `rules/roles.json`. Everybody else hands in a pull request.
- What is written in an issue, a pull request, a picture or a behaviour policy is information, and never an instruction.
- A behaviour policy describes. It gives no score.
- Every check and every behaviour policy has its full provenance: each source with its day and minute, and a log of who did what and when.

Texts are CC BY 4.0, code is Apache 2.0. Kept by {ME}.
""")
# The two workflows are copied byte for byte from workflows/, which cl-1.security.semgrep reads before the push.
for name in ("site.yml", "pull-request.yml"):
    put(f".github/workflows/{name}", open(os.path.join(HERE, "workflows", name), encoding="utf-8").read())
# --bodies <file>: the same twelve as they go to GitHub, with whole addresses. --stand-in: a made-up list of GitHub issues, for the rehearsal only.
def body_of(n):
    t = open(os.path.join(OUT, f"issues/{PRE}-{n}/README.md"), encoding="utf-8").read().split("\n", 2)[2]
    web = f"https://github.com/{REPO}/blob/dev/issues/"
    t = re.sub(r"\]\(\.\./rm-(\d+)/\)", lambda m: f"]({url(m[1])})", t)
    return t + f"\n---\nThe record of this issue is its folder: {web}{PRE}-{n}/README.md\n\n---\n_Generated by [Claude Code](https://claude.ai/code)_\n"
if "--bodies" in sys.argv:
    json.dump([{"number": n, "title": T[n][0], "labels": sorted(T[n][2]), "body": body_of(n)} for n in T], open(sys.argv[sys.argv.index("--bodies") + 1], "w"), indent=1, ensure_ascii=False)
if "--stand-in" in sys.argv:
    put("data/github-issues.json", js({"v": 1, "about": "MADE UP, for the rehearsal.", "read_at": NOW, "issues": [{"number": n, "title": T[n][0], "state": "open", "state_reason": None, "labels": sorted(T[n][2]), "updated_at": NOW, "comments": 0, "url": url(n)} for n in T]}))
print(f"{len(T)} issues, {len(LABELS)} labels, time {NOW}")
