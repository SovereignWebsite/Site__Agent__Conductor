"""collect.py: what each agent of this repository says about itself, for the Admin page "Agents".
Reads site/factory/dinis-cruz/<account>/<role>/agent.json (state, waiting_on, done, updated) and puts it beside the agent in agents.json. It invents nothing: an agent that says nothing gets nothing.
Run at every wake of cl-1.send.conductor: python3 agents/collect.py && python3 agents/build.py"""
import json, re, subprocess, urllib.request
from pathlib import Path
HERE = Path(__file__).resolve().parent; OWNER = HERE.parents[2]
def short(text, n): text = re.sub(r'\s+', ' ', str(text or '')).strip(); return text if len(text) <= n else text[:n - 1].rsplit(' ', 1)[0] + ' ...'
ELSEWHERE = {'cl-1.send.dev': ('Site__Agent__Dev', 'send.dev'), 'cl-1.send.skill': ('Site__Agent__Dev', 'send.skill'), 'cl-1.send.website': ('Site__Agent__Dev', 'send.website'), 'cl-1.send.ambassador': ('Site__Agent__Outreach', 'send-ambassador')}          # whose home is another public repository
def there(name):
    repo, role = ELSEWHERE[name]
    try:
        with urllib.request.urlopen(f'https://raw.githubusercontent.com/SovereignWebsite/{repo}/dev/site/factory/dinis-cruz/cl-1/{role}/agent.json', timeout=15) as r: return json.load(r)
    except Exception as e: print(name, 'not read:', e); return None
def said(name):
    account, _, role = name.partition('.'); at = OWNER / account / ('send' if role == 'send.conductor' else role) / 'agent.json'
    d = json.loads(at.read_text(encoding='utf-8')) if at.is_file() else there(name) if name in ELSEWHERE else None
    if not d: return None
    out = {}
    if isinstance(d.get('state'), str): out['now'] = short(d['state'], 240)
    waits = [w for w in d.get('waiting_on') or [] if isinstance(w, dict) and str(w.get('who', '')).lower().startswith('dinis')]
    if waits: out['waits_for_dinis'] = [{'what': short(w.get('what'), 200), 'since': w.get('since')} for w in waits[:5]]
    done = [x for x in d.get('done') or [] if isinstance(x, dict) and x.get('text')]
    if done: out['done'] = [{k: short(x[k], 200) for k in ('when', 'text', 'url') if x.get(k)} for x in done[:5]]
    if d.get('updated'): out['updated'] = d['updated']
    return out
p = HERE / 'agents.json'; data = json.loads(p.read_text(encoding='utf-8')); n = 0
for account in data['accounts']:
    for a in account['agents']:
        for k in ('now', 'waits_for_dinis', 'done', 'updated'): a.pop(k, None)
        got = said(a['name'])
        if got: a.update(got); n += 1
data['checked_at'] = subprocess.check_output(['date', '-u', '+%Y-%m-%dT%H:%MZ'], text=True).strip()
p.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n', encoding='utf-8'); print(n, 'agents speak for themselves')
