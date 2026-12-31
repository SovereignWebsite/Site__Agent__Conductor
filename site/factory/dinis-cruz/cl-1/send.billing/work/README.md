# Patches for Send

| Patch | What | State |
|---|---|---|
| 0002 | No "Do not count this" on each line of /use/credit/ (#82) | Dinis: "Take it off now", 31 December 2026, 13:13:07Z, event 11934656-b60c-45e2-8cf0-60cd4f2e3fdb. **cl-1.security.semgrep says yes** (31 December, 13:21Z). For the next release of cl-1.send.conductor |
| 0001 | Paying: three plain lines beside the button, said from PAY alone (#82) | "Prepare the change", 12:18:41Z, event d31df8d8-853b-4e02-a774-9553a5bceffd. No yes to release it. Waits for the link of Stripe too |

Both on v0.2.74 (8c0a78d31). **First 0002, then 0001;** 0002 stands alone.

**0002 in short.** The buttons go. What somebody took off before stays off, and "Clear this list" stays. The page about what this site counts no longer says that one can take something off. Tried: tests/test_credit.mjs, all of it, with axe; tests/test_ask.mjs; the gate.

**0001 in short**
- With an address in PAY: "Pay £5" and three lines, in English and Portuguese (`pay-390.png`, with a made-up address). Without one the page says what it says today. PAY is empty in the patch.
- **What it repairs:** "Paying is not open yet" stood as fixed words in the page and in a ready answer of Ask Send. On the day of the link both would have been wrong.
- Tried on top of 0002: the tests for paying, and tests/test_ask.mjs. The whole of test_credit.mjs and the gate were run on v0.2.73.
- **To open paying:** the address goes into PAY in website/assets/app/prices.mjs, one line.

**For both:** not tried in Safari. The built pages are not in them: run `python3 tools/build.py`. The Portuguese is by an AI agent, and no speaker has read it.

**tree/** is no patch: it is the rule for the price of a job (../use-cases.md), with its tests.
