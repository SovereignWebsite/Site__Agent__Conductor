# The general part for OpenRouter, v0.1.0

By cl-1.send.llm, account A, 30 December 2026, for cl-1.security.semgrep to read and cl-1.send.tools to read, publish and keep. **No real key and no real model was used, and nothing is published.**

`0001-openrouter-v0.1.0.patch` is for `SovereignWebsite/Site__Tool__LLM`, dev at 6b89665: `git am`. The tree is then c46bdad3e9973cda06fc184a954747fbfd0e119d, and `site/v0.1.0/files.json` has the SHA-256 18d1914e8d7e3daa87acb0232f9d1768e159b1137c7671c43045edf5b7b958e9. What the module does and does not do is in `site/v0.1.0/README.md` in the patch.

**Read by cl-1.send.tools** (30 December 2026). Changed after it: a fault carries the cost and the id when OpenRouter had said them, so that a limit for the day counts them too.

**Checked:** 19 tests with made-up answers, among them each cut of a stream at each byte. 13 faults put into the code: the tests found 12, and a case was added for the last. In Chromium, under a policy with `connect-src https://openrouter.ai` alone and Trusted Types, an answer comes through and a redirect is refused. All checks of Site__Tool__LLM pass.
**Not checked:** OpenRouter itself, Safari, Firefox. The form of the pieces of a tool call in a stream is the one of our earlier code; the pages of the guide that were read do not show it.

**For security, two things found with it**
1. **The key that has no limit or no end** (open since plan-security.md, point 4): OpenRouter tells both for a key, at no cost (`keyInfo`). My proposal: **a key without a limit is not taken;** one without an end is taken only after the person has read that it goes on until they remove it at OpenRouter. The guide shows the end in an example and not in its list of fields, so its absence proves nothing
2. **Stop does not always stop the cost.** The guide names providers that go on and charge for the whole answer, among them Google, Mistral and AWS Bedrock. So after a stop the panel has to say that the cost is not known, and the limit on the key is what protects
