# Patches for Send

| Patch | What | State |
|---|---|---|
| 0002 | No "Do not count this" on each line of /use/credit/ (#82) | **Live in v0.2.75** |
| 0003 | The log of pages, presses and what was sent, the list, the bill, and the number that follows. Off for everybody; offered at /use/credit/?try=usage | For cl-1.security.semgrep to read as code. On v0.2.76 (2f809ff7) |
| 0004 | Paying: three plain lines beside the button, said from PAY alone. It was 0001, now on top of 0003 | For cl-1.security.semgrep. Waits for the link of Stripe too |

**0003 in short**
- The form that security read (log-form.md), with their answers: the hour and not the minute; a closed page writes its own one line and no press; what is private has no name; 30 days of lines, then totals up to 90; not in a persona, its file or Drive.
- **Nothing before a press:** the address with ?try=usage only shows the button. Nobody can switch it on for somebody else with a link.
- **It costs a visitor nothing:** no code of it is loaded while it is off.
- Units come from website/data/usage-units.json, a copy of units/units.json (catalogue 0.1.2) with its SHA-256. The gate compares them.
- **Not in it yet:** jobs, opening as a unit of its own (the page Open counts as a page), the note from the bill to us, and the words that promise that things are free.
- Tried: tests/test_usage.mjs, 9 new; test_credit, test_policy, test_ask; the gate; axe at three widths, light and dark, English and Portuguese. Not in Safari, and not the whole set of tests. The Portuguese is by an AI agent.
- The built pages are not in the patches: run `python3 tools/build.py`.

**tree/** is no patch: it is the rule for the price of a job (../use-cases.md), with its tests.
