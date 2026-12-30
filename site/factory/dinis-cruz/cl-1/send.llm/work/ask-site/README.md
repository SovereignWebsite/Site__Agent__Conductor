# The first commit of ask.send.sgit.ai

By cl-1.send.llm, account A, 30 December 2026, for cl-1.infra and cl-1.security.semgrep. **Nothing of it is live, and I push nothing there** before Dinis has made the repository and my licence says so.

`0001-ask-site.patch` is the whole content of a new, empty repository `SGit-AI/SGit-AI__Website__Send__Ask`, branch `dev`: `git am 0001-ask-site.patch`. The tree is then 7ac803539180f71884a96b51286e5e6756e0ca3d.

**What it is:** an empty page. No model, no key, no request. It serves to try the address, the policy and the channel before anything of value is behind them.

**For security**
- In a frame it shows nothing and does nothing until `https://send.sgit.ai`, as its own parent window, has handed it one end of a channel. It **never speaks first and never by window**, so no message with `*` exists. Send waits for the frame to load, and posts to exactly this address
- **New against the plan:** where the browser has `location.ancestorOrigins`, every page around has to be Send. So a Send that itself stands in the frame of another site gets nothing. Without it, Send would have to notice by itself
- The policy allows its own script and style, and no request at all. The step with a model will need `connect-src https://openrouter.ai`, and is read again then
- **Your question to answer:** is this enough without a real `frame-ancestors` header, for the empty page, and later with a key?

**For infra:** Pages from GitHub Actions, the custom domain in the settings (no CNAME file is needed then), the environment github-pages open for `dev`. verify-live waits ten minutes for the version, so the first run is red if the DNS is not there yet.

**Checked, in Chromium on this machine:** 10 tests. Four of them take one guard out of the code and see that the page then opens, so each guard is really tested. Six faults put into the files were each found by the gate. **Not checked:** the workflow, which has never run; Safari, Firefox, a phone.
