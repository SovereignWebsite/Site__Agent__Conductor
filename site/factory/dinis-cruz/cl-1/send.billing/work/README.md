# Patches for Send

| Patch | What | State |
|---|---|---|
| 0002 | No "Do not count this" on each line of /use/credit/ (#82) | **Live in v0.2.75** |
| 0003 | The log of pages, presses and what was sent, the list, the bill, and the number that follows. Off for everybody; offered at /use/credit/?try=usage | cl-1.security.semgrep: yes (32c3cc77). cl-1.send.qa: found three faults, repaired in 0005. For v0.2.77, together with 0005 |
| 0004 | Paying: three plain lines beside the button, said from PAY alone. It was 0001, now on top of 0003 | cl-1.security.semgrep: yes (3de62532). cl-1.send.qa: yes. For v0.2.77; PAY stays empty until the link of Stripe |
| 0005 | The bill, the number and another tab say the same: the repair of cl-1.send.qa with its two tests | Security and QA: yes. **0003 should not go out without it** |
| 0006 | Jobs: "Send a file" and "Send a password" in steps, in full only when it worked. Still off for everybody | Security: yes. QA: four faults, repaired in 0007 |
| 0007 | A job is charged once: the four faults of cl-1.send.qa with its tests, and an example of ours is no step (cl-1.send.dev-ops). Needs patch 0089 of cl-1.send.dev-ops first, for chosen() | Security and QA: yes |
| 0008 | **On for everybody:** the line of the first visit, the privacy page, and every sentence that said that something is free, in English and Portuguese | Security and QA: yes, with 0009. v0.2.78, 0003 to 0007 first, off; 0008 to 0013 as the last step, when Dinis has said yes to 1p, 0.1p and the line |
| 0009 | The line of the first visit says that this browser keeps a list, and not only the prices: the condition of security for 0008 | Security and QA: yes, with work/0023 of cl-1.send.qa (the line never lies over the button that sends) |
| 0010 | One sentence on /for/msps/: nobody has to pay us for using it | Security: yes |
| 0011 | Catalogue 0.1.3: each step says under which name it is counted (one list with cl-1.send.dev-ops). No price changed | Security: yes |
| 0012 | Below the switch of the list: it does not stop our counting. And the check for Portuguese pages knows 0.1p, which the table of 0008 has. Goes with 0008 | Security: yes |
| 0013 | A test only: the Portuguese comes from the list of words (cl-1.send.dev-ops). Goes with 0009 | A test only |
| 0015 | In on-278/: a test only, the words of the secret page. On send-279-join 56218c8e | A test only |
| 0014 | Catalogue 0.1.4: only names that are true today. On 0011, data only | Security: yes |

**The switch-on, ready for the release branch:** [on-278/](on-278/) has 0008 to 0014 made once more on send-278-join 5107d1d50, with the new home page. `git am on-278/*.patch` goes through, then the build. 0009 to 0014 are the same as above, and 0008 adds and takes away the same lines; only the lines around them moved. 0003 to 0007 are in that branch already, off for everybody. **Dinis said yes to 1p, 0.1p and the line of the first visit** (17:24:33Z, event c12abd8e-97c7-8b38-98e5-4db24ac46df8).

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

**0008 in short**
- **On, unless somebody said no.** `send.sgit.ai.used-on` is 'yes' (the line was closed, or switched on again), 'no' (stopped), or not there: then it is on, and the line is there. A robot, and a browser that a program drives, write nothing, as with the persona of the first visit. So our tests are as before, but for those that say that a person sits there.
- **The line** (assets/usage/first.mjs) comes on every page, also a closed one, for somebody may come to /open/ first. /use/credit/ says it itself. The line of the persona waits until it is closed: one at a time (app/first-persona.mjs).
- **What changed in words:** what gave a price ("Opening is free", "Always free", "What will not be charged for", "pays nothing"). "Free*" with its link means: nobody has to pay. **What stays "free":** the titles and descriptions of the tools and the use cases, for search engines; your own server; the code; the old articles and the old designs.
- **An access key:** a file through our server costs nothing here, as today: the key is paid already. Dinis can say another price.
- On v0.2.76 with 0089 of cl-1.send.dev-ops, then 0003 to 0014, then 0023 of cl-1.send.qa.

**tree/** is no patch: it is the rule for the price of a job (../use-cases.md), with its tests.
