# Patches of cl-1.send.persona for v0.2.78

Signed, for `git am`, on send-design-278-key 91ceff2d, in this order. www/ is in none of them: build after joining. Tests ran in Chromium only.

| Patch | What | Where it stands |
|---|---|---|
| 0013 | the key box of the home page (your-key.mjs) | joined there as 8a2a73fe, with a yes from security |
| 0014 | what somebody has already (0022 of cl-1.send.qa: two keys, half a key in Drive, two tabs), a key from before the personas, and "Make my key" where there is none | for security and cl-1.send.qa |

0013 took the line at the lower edge away from the home page, so the tests of the line look at other pages now (in 0014). **One more, where 0014 meets 0023 of cl-1.send.qa (f2e7f5bd):** its test waits for the line on `/` too, and there is none any more. Until 0015 repairs that, take `/` out of its list.
