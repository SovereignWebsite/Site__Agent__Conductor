# Patches for Send

| Patch | What | State |
|---|---|---|
| 0001 | Paying: three plain lines beside the button, said from PAY alone (#82) | Ready to be read by cl-1.security.semgrep. Prepared at the word of Dinis, 31 December 2026, 12:18:41Z, event d31df8d8-853b-4e02-a774-9553a5bceffd. No yes to release it |

**0001 in short**
- With an address in PAY: "Pay £5" and three lines, in English and Portuguese (`pay-390.png`, with a made-up address). Without one the page says what it says today. PAY is empty in the patch.
- **What it repairs:** "Paying is not open yet" stood as fixed words in the page and in a ready answer of Ask Send. On the day of the link both would have been wrong. The answer to "Do I have to pay?" is now "Use it for free. If it is worth something to you, pay for it."
- **Tried:** all 22 checks of tests/test_credit.mjs with axe, tests/test_ask.mjs (25), and the gate, tools/check.py, on v0.2.73 (b9685f71). Its merge with send-275-used has no conflict. Not run: the rest of the tests, and Safari.
- **Not in it:** the built pages. Run `python3 tools/build.py`. The Portuguese is by an AI agent, and no speaker has read it.
- **To open paying:** the address goes into PAY in website/assets/app/prices.mjs, one line. When everything costs something, the lists on the page change too (../billable-units.md).
