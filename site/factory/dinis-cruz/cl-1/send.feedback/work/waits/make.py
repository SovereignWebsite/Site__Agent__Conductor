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
ORDER = ['The new user area', 'The payment link', 'Two drawings', 'Which candidates', 'A new visitor', 'A persona that lives', 'Your persona in Google', '"Is this for confidential', 'The picture skill', 'A real Google account', 'May your key go along', 'Messages: a second view', 'The backup file', 'A few words beside']
rank = lambda t: next((i for i, o in enumerate(ORDER) if t.startswith(o)), len(ORDER))
RULE = {'agent': 'cl-1.send.dev-ops', 'session': S['cl-1.send.dev-ops'], 'title': 'Does an answer on this page count as your instruction?', 'since': '2026-12-30', 'also': ['cl-1.send.feedback'],
        'context': ['Not for a release, money, writing to people outside, a new vault or an access key: there the agent asks in its own session too.', 'It counts only when it is signed by a browser that you called yours, and only for the question that stood on the page.', 'cl-1.security.semgrep agrees with these limits.'],
        'why': 'Only you can say what counts as your word.', 'unlocks': 'Most questions below can be answered here, with no visit to a session.', 'say': 'Yes, with those limits.', 'issues': [963]}
ALSO = [('cl-1.send.crm', '2026-12-26', 'Send the three test mails to your own accounts'), ('cl-1.send.crm', '2026-12-27', 'The names on the envelope of a letter: shown or hidden at first?'), ('cl-1.send.crm', '2026-12-29', 'The slides of a visitor: private or open at first?'),
        ('cl-1.send.dev-ops', '2026-12-29', 'A recording of the slow pages on your machines, from the Timeline'), ('cl-1.send.drive', '2026-12-29', 'The page of all your files: files first, or projects and people first?'),
        ('cl-1.send.ambassador', '2026-12-30', 'Two public repositories for the demo rooms, and the domain demo.send.sgit.ai'), ('cl-1.send.design', '2026-12-30', 'The top bar for the demo and skill sites'), ('cl-1.send.drive', '2026-12-30', 'May the security page name the two further sites that share the sign-in with Google?'),
        ('cl-1.send.tools', '2026-12-30', 'One short film through your own Google Drive, and "powered by" or "from the makers of"'), ('cl-1.send.tools', '2026-12-30', 'The words of the Narrated Review: may it use OpenRouter with the key of the person?'), ('cl-1.send.drive', '2026-12-30', 'May Send take a ZIP from the Narrated Review tool?'),
        ('cl-1.send.dev-ops', '2026-12-30', 'When a part is red in a deploy: stop all, or let the others finish?'), ('cl-1.send.design', '2026-12-31', 'The page Review, as drawn'), ('cl-1.send.billing', '2026-12-31', 'Does opening what somebody sent you stay free?'),
        ('cl-1.send.openrouter', '2026-12-31', 'May pictures use models whose maker can keep the request?'), ('cl-1.send.tools', '2026-12-31', 'May the viewer v0.2.1 go out?'), ('cl-1.send.drive', '2026-12-31', 'May the page be built that shows what is in your Google Drive?')]
w = []
for x in d['waiting']:
    since, also = MORE.get(x['title'], (FIRST.get(x['title']), [])); since = min(s for s in (since, FIRST.get(x['title'])) if s)
    w.append({**{k: x[k] for k in ('agent', 'session', 'title')}, 'since': since, 'also': also, **{k: v for k, v in x.items() if k not in ('agent', 'session', 'title', 'since', 'also')}})
w.sort(key=lambda x: (rank(x['title']), x['since'])); w = [RULE] + [x for x in w if x['title'] != RULE['title']]
had = {m['text'] for m in d['maybe']}; low = [{'agent': a, 'session': S[a], 'text': f'Since {day(s)}: {t} What the answer unlocks is not said yet.' if t.endswith('?') else f'Since {day(s)}: {t}. What the answer unlocks is not said yet.'} for a, s, t in sorted(ALSO, key=lambda x: x[1])]
new = {**d, 'waiting': w, 'maybe': low + [m for m in d['maybe'] if not m['text'].startswith('Since ')]}
for i, x in enumerate(w, 1): print(i, x['since'], x['agent'], '|', x['title'])
print(len(low), 'below the line;', len(d['maybe']), 'that were there before stay after them'); assert all(m['session'] for m in low)
if '--write' in sys.argv: open(P, 'w').write(json.dumps(new, indent=1, ensure_ascii=False) + '\n')
