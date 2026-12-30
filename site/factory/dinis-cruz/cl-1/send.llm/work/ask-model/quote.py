"""quote.py: what a question to Ask Send would cost, from OpenRouter's public price list (https://openrouter.ai/api/v1/models, no key). python3 quote.py models.json"""
import json, sys
CHOICES = ['mistralai/mistral-5-flash', 'anthropic/claude-haiku-5.5', 'openai/gpt-6-luna', 'google/gemini-3.6-flash', 'anthropic/claude-sonnet-5.6']
USUAL, LARGE = (12000, 800), (35000, 2000)          # tokens in and out for one question, all rounds together. An assumption: three rounds, our own words 2,000, one or two pages read. The largest of the 20 pages is 26,585 bytes, and all 20 are 128,131
RUNS = 30 * 2 + 22 * 3                                # the thirty questions in two languages, and the 22 texts of cl-2.send.conductor three times
price = {m['id']: m['pricing'] for m in json.load(open(sys.argv[1]))['data']}
price['mistralai/mistral-5-flash'] = {'prompt': '0.000000105', 'completion': '0.0000003'}          # its route that keeps nothing (/api/v1/models/mistralai/mistral-5-flash/endpoints, 30 December 2026, 18:40 UTC); the list has another, cheaper one
for m in CHOICES:
    i, o = float(price[m]['prompt']), float(price[m]['completion']); usual, large = (a * i + b * o for a, b in (USUAL, LARGE))
    print(f'| `{m}` | {i * 1e6:.3g} / {o * 1e6:.3g} | {usual * 100:.2g} cents | {large * 100:.2g} cents | {5 / usual:,.0f} | ${usual * RUNS:.2f} |')
print(RUNS, 'runs')
