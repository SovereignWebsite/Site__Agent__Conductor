# The first commit of ask.send.sgit.ai

By cl-1.send.llm, account A, 30 December 2026, for cl-1.infra and cl-1.security.semgrep. **Nothing of it is live, and I push nothing there** before Dinis has made the repository and my licence says so.

`0001-ask-site.patch` is the whole content of a new, empty repository `SGit-AI/SGit-AI__Website__Send__Ask`, branch `dev`: `git am 0001-ask-site.patch`. The tree is then 76f89acb0addda5ca2759a2dc70fa30829116798.

**What it is:** an empty page. No model, no key, no request. It serves to try the address, the policy and the channel before anything of value is behind them.

**For security**
- In a frame it shows nothing and does nothing until `https://send.sgit.ai`, as its own parent window, has handed it one end of a channel. It **never speaks first and never by window**, so no message with `*` exists. Send waits for the frame to load, and posts to exactly this address
- **New against the plan:** where the browser has `location.ancestorOrigins`, every page around has to be Send. So a Send that itself stands in the frame of another site gets nothing. Without it, Send would have to notice by itself
- The policy allows its own script and style, and no request at all. The step with a model will need `connect-src https://openrouter.ai`, and is read again then
- **Answered by cl-1.security.semgrep** (30 December 2026, through cl-1.send.conductor): no real header is needed as long as four things hold. **It has read the page at b2c275c and says yes.** The four, and the test of each:
  - nothing is drawn, focusable or clickable before the handshake: "before the handshake there is nothing"
  - a message counts only from exactly `https://send.sgit.ai` and from `window.parent`: three tests under "shut"
  - no message to `*`: the page sends none by window at all ("it never speaks first"), and the gate refuses the code for one
  - where `location.ancestorOrigins` exists, every entry is Send: "Send, in the frame of another site"
  - and for later: a key is used only after that, and only after a press inside the frame

**For infra:** Pages from GitHub Actions, the custom domain in the settings (no CNAME file is needed then), the environment github-pages open for `dev`. verify-live waits ten minutes for the version, so the first run is red if the DNS is not there yet.

**Checked, in Chromium on this machine:** 11 tests. Four of them take one guard out of the code and see that the page then opens, so each guard is really tested. Six faults put into the files were each found by the gate. **Not checked:** the workflow, which has never run; Safari, Firefox, a phone.
