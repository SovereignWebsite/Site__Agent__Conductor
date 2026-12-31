#!/usr/bin/env python3
"""make.py: the next decisions.json, from the one of today: the day of each question, sorted by what it unlocks, and what does not say so below the line ("Also").
Use, from the root of the repository: python3 <this> [--write]. It says what it would do; --write changes send/decisions/decisions.json, which is cl-1.send.conductor's."""
import json, subprocess, sys
P = 'site/factory/dinis-cruz/cl-1/send/decisions/decisions.json'; S = {a['name']: a.get('session') for c in json.load(open('site/factory/dinis-cruz/cl-1/send/agents/agents.json'))['accounts'] for a in c['agents']}
d = json.load(open(P)); NAMES = {'01': 'January', '12': 'December'}; day = lambda t: f"{int(t[8:10])} {NAMES[t[5:7]]}"
def firsts():
    out = {}
    for l in subprocess.run(['git', 'log', '--reverse', '--format=%H %cI', '--', P], capture_output=True, text=True).stdout.split('\n'):
        if not l: continue
        h, t = l.split(' ')
        try: x = json.loads(subprocess.run(['git', 'show', f'{h}:{P}'], capture_output=True, text=True).stdout)
        except ValueError: continue
        for w in x.get('waiting', []): out.setdefault(w['title'], t[:10])
    return out
FIRST = firsts()
# older days, and who else waits for the same: from agents.json, compared by their words
MORE = {'A persona that lives in Google Drive only: four choices': ('2026-12-30', []), 'The new user area: shall we build it as it is drawn?': ('2026-12-30', ['cl-1.send.design']), 'The payment link at Stripe, £5': ('2026-12-30', ['cl-1.send.design']),
        'Two drawings to click: sending a file, and What you sent as a drive': ('2026-12-30', ['cl-1.send.design']), 'The picture skill: may the first push go out?': ('2026-12-28', ['cl-1.send.conductor'])}
# the order is a judgement: what unlocks most for Dinis or for others first
ORDER = ['The new user area', 'The payment link', 'Two drawings', 'Which candidates', 'A new visitor', 'A persona that lives', 'Your persona in Google', '"Is this for confidential', 'The picture skill', 'A real Google account', 'May your key go along', 'Messages: a second view', 'The backup file', 'A few words beside', 'Does opening what', 'May the picture page', 'May usage, prices', 'Two public repositories']
rank = lambda t: next((i for i, o in enumerate(ORDER) if t.startswith(o)), len(ORDER))
# what is about one of the six for which an answer on the page is only a note (Dinis, 31 December 2026, event f6d22a5f); all others that stand here count. What is new and not named here is not marked, and so a note
ABOUT = {'The payment link at Stripe, £5': 'money', 'The picture skill: may the first push go out?': 'release', "A real Google account for tests of Send's storage?": 'key', 'Does opening what somebody sent you stay free?': 'money'}
COUNTS = ['The new user area', 'Two drawings', 'Which candidates', 'A new visitor', 'A persona that lives', 'Your persona in Google', '"Is this for confidential', 'May your key go along', 'Messages: a second view', 'The backup file', 'A few words beside', 'May usage, prices', 'May the picture page']
# as their makers wrote them to me on 31 December 2026
NEW = [
    {'agent': 'cl-1.send.billing', 'title': 'Does opening what somebody sent you stay free?', 'since': '2026-12-31', 'context': ['Our advice: free, and written down at £0.00, so that the list is whole and the promise holds.'], 'why': 'It is what we promise on Prices, on the home page and in the use cases.', 'unlocks': 'The price list of the new usage page, and whether "Opening is free" may stay.', 'say': 'Keep opening free.', 'issues': [82]},
    {'agent': 'cl-1.send.billing', 'title': 'May usage, prices and how they work move to a home of their own, /usage/?', 'since': '2026-12-31', 'context': ['The old addresses go on working. Our advice: yes.'], 'why': 'It changes where people find what Send costs.', 'unlocks': 'The plan for the move, with cl-1.send.dev and cl-1.send.design.', 'say': 'Move to usage.', 'issues': [82]},
    {'agent': 'cl-1.send.openrouter', 'title': 'May the picture page use models whose maker may keep the request?', 'since': '2026-12-31', 'context': ['Of the 67 picture models at OpenRouter only 8 keep nothing, by its public list, and nobody of us has tried those.', 'Our advice: yes, with a clear notice and the price before each picture.', 'No: "Only no-retention ones."'], 'why': 'It is about what a maker may keep of what somebody writes.', 'unlocks': 'Which models the picture page is planned for, and then the page.', 'say': 'Yes, images too.', 'issues': []},
    {'agent': 'cl-1.send.ambassador', 'title': 'Two public repositories for the demo rooms, and the domain demo.send.sgit.ai', 'since': '2026-12-30', 'context': ['You do this yourself, on GitHub and in Route 53. The steps: https://github.com/SovereignWebsite/Site__Agent__Infra/blob/dev/site/factory/dinis-cruz/cl-1/records/sgit-ai-new-sites.md', 'Not urgent: the rooms can be played at https://outreach.agents.sovereignweb.site/factory/dinis-cruz/cl-1/send-ambassador/rooms/', 'Begin with the domain, which can take up to 24 hours.'], 'why': 'Only you can make a repository in SGit-AI and verify a domain.', 'unlocks': 'With one more yes, the two demo rooms at addresses that can be shown to people.', 'say': 'Both demo repositories are there.', 'issues': []},
]
ALSO = [('cl-1.send.crm', '2026-12-26', 'Send the three test mails to your own accounts'), ('cl-1.send.crm', '2026-12-27', 'The names on the envelope of a letter: shown or hidden at first?'), ('cl-1.send.crm', '2026-12-29', 'The slides of a visitor: private or open at first?'),
        ('cl-1.send.dev-ops', '2026-12-29', 'A recording of the slow pages on your machines, from the Timeline'), ('cl-1.send.drive', '2026-12-29', 'The page of all your files: files first, or projects and people first?'),
        ('cl-1.send.design', '2026-12-30', 'The top bar for the demo and skill sites'), ('cl-1.send.drive', '2026-12-30', 'May the security page name the two further sites that share the sign-in with Google?'),
        ('cl-1.send.tools', '2026-12-30', 'One short film through your own Google Drive, and "powered by" or "from the makers of"'), ('cl-1.send.tools', '2026-12-30', 'The words of the Narrated Review: may it use OpenRouter with the key of the person?'), ('cl-1.send.drive', '2026-12-30', 'May Send take a ZIP from the Narrated Review tool?'),
        ('cl-1.send.dev-ops', '2026-12-30', 'When a part is red in a deploy: stop all, or let the others finish?'), ('cl-1.send.design', '2026-12-31', 'The page Review, as drawn'), ('cl-1.send.tools', '2026-12-31', 'May the viewer v0.2.1 go out?'), ('cl-1.send.drive', '2026-12-31', 'May the page be built that shows what is in your Google Drive?')]
w = []
for x in d['waiting']:
    since, also = MORE.get(x['title'], (FIRST.get(x['title']), [])); since = min(s for s in (since, FIRST.get(x['title'])) if s)
    w.append({**{k: x[k] for k in ('agent', 'session', 'title')}, 'since': since, 'also': also, **{k: v for k, v in x.items() if k not in ('agent', 'session', 'title', 'since', 'also')}})
have = {x['title'] for x in w}; w += [{**x, 'session': S[x['agent']], 'also': []} for x in NEW if x['title'] not in have]
for x in w:
    if x['title'] in ABOUT: x.update(counts=False, about=ABOUT[x['title']])
    elif any(x['title'].startswith(c) for c in COUNTS): x['counts'] = True
w.sort(key=lambda x: (rank(x['title']), x['since']))
had = {m['text'] for m in d['maybe']}; low = [{'agent': a, 'session': S[a], 'text': f'Since {day(s)}: {t} What the answer unlocks is not said yet.' if t.endswith('?') else f'Since {day(s)}: {t}. What the answer unlocks is not said yet.'} for a, s, t in sorted(ALSO, key=lambda x: x[1])]
new = {**d, 'waiting': w, 'maybe': low + [m for m in d['maybe'] if not m['text'].startswith('Since ')]}
for i, x in enumerate(w, 1): print(i, x['since'], x['agent'], '|', x['title'], '|', 'counts' if x.get('counts') else 'a note' + (': ' + x['about'] if x.get('about') else ''))
print(len(low), 'below the line;', len(d['maybe']), 'that were there before stay after them'); assert all(m['session'] for m in low)
if '--write' in sys.argv: open(P, 'w').write(json.dumps(new, indent=1, ensure_ascii=False) + '\n')
