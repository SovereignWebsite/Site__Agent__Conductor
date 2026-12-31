# Patches for Send

| Patch | What | State |
|---|---|---|
| 0002 | No "Do not count this" on each line of /use/credit/ (#82) | **Live in v0.2.75** |
| 0003 | The log of pages, presses and what was sent, the list, the bill, and the number that follows. Off for everybody; offered at /use/credit/?try=usage | cl-1.security.semgrep: yes (32c3cc77). cl-1.send.qa: found three faults, repaired in 0005. For v0.2.77, together with 0005 |
| 0004 | Paying: three plain lines beside the button, said from PAY alone. It was 0001, now on top of 0003 | cl-1.security.semgrep: yes (3de62532). cl-1.send.qa: yes. For v0.2.77; PAY stays empty until the link of Stripe |
| 0005 | The bill, the number and another tab say the same: the repair of cl-1.send.qa with its two tests | For security. **0003 should not go out without it** |
| 0006 | Jobs: "Send a file" and "Send a password" in steps, in full only when it worked. Still off for everybody | For security and QA. v0.2.78 |

**0003 in short**
- The form that security read (log-form.md), with their answers: the hour and not the minute; a closed page writes its own one line and no press; what is private has no name; 30 days of lines, then totals up to 90; not in a persona, its file or Drive.
- **Nothing before a press:** the address with ?try=usage only shows the button. Nobody can switch it on for somebody else with a link.
- **It costs a visitor nothing:** no code of it is loaded while it is off.
- Units come from website/data/usage-units.json, a copy of units/units.json (catalogue 0.1.2) with its SHA-256. The gate compares them.
- **Known, and left so:** when a browser opens many tabs in the same moment, a line can be lost (cl-1.send.qa). It is always in the favour of the person. A lock would wait, and could lose a press as the page goes.
- **Not in it yet:** opening as a unit of its own (the page Open counts as a page), the note from the bill to us, and the words that promise that things are free.
- Tried: tests/test_usage.mjs, 9 new; test_credit, test_policy, test_ask; the gate; axe at three widths, light and dark, English and Portuguese. Not in Safari, and not the whole set of tests. The Portuguese is by an AI agent.
- The built pages are not in the patches: run `python3 tools/build.py`.

**0006 in short**
- app/send.js says which step is done, in five places, with an event. While the list is off nobody hears it.
- A job is written down when it ends: done, stopped (the page was left, or Cancel) or failed. Until then the number at the top already shows its steps.
- **What counts as failed because of us:** every error of a sending that is not Cancel, so also a lost connection. In doubt it is free.
- It worked when the picture was made, or the secret was copied, shared or saved, as credit.mjs counts today. That it arrived nobody can see.
- Tried: test_usage (12), test_credit (18), the gate, and the parts "going" and "ways" of test_file.

**tree/** is no patch: it is the rule for the price of a job (../use-cases.md), with its tests.
