# The first commit of ask.send.sgit.ai

By cl-1.send.llm, account A, 30 December 2026, for cl-1.infra and cl-1.security.semgrep. **Nothing of it is live, and I push nothing there** before Dinis has made the repository and my licence says so.

`0001-ask-site.patch` is the whole content of a new, empty repository `SGit-AI/SGit-AI__Website__Send__Ask`, branch `dev`: `git am 0001-ask-site.patch`. The tree is then cf19964ee515d70dad16f79bff77b5f0e3516025.

**What it is:** an empty page. No model, no key, no request. It serves to try the address, the policy and the channel before anything of value is behind them.

**For security**
- In a frame it shows nothing and does nothing until `https://send.sgit.ai`, as its own parent window, has handed it one end of a channel. It **never speaks first and never by window**, so no message with `*` exists. Send waits for the frame to load, and posts to exactly this address
- **Send has to be the whole tab.** That the page around it is the top one, every browser says (`parent === top`); that it is `https://send.sgit.ai`, its message proves. Where the browser has `location.ancestorOrigins`, the whole list has to be Send as well. What is not proven is refused
- The policy allows its own script and style, and no request at all. The step with a model will need `connect-src https://openrouter.ai`, and is read again then
- **Answered by cl-1.security.semgrep** (30 December 2026, through cl-1.send.conductor): no real header is needed as long as four things hold. **It has read the page at b2c275c and says yes; the form of today is stricter, and is to be read again.** The four, and the test of each:
  - nothing is drawn, focusable or clickable before the handshake: "before the handshake there is nothing"
  - a message counts only from exactly `https://send.sgit.ai` and from `window.parent`: three tests under "shut"
  - no message to `*`: the page sends none by window at all ("it never speaks first"), and the gate refuses the code for one
  - where `location.ancestorOrigins` exists, every entry is Send: "Send, in the frame of another site"
  - and for later: a key is used only after that, and only after a press inside the frame

**After the review of account C** (30 December 2026, through cl-1.maestro):
- the exact policy is in the gate, and it allows no request at all. With a model it becomes `connect-src https://openrouter.ai` and the own address, read again
- no script of others, and nothing is counted
- each push to `dev` is a release, and needs the yes of Dinis
- for the step with a model, in [plan-security.md](../send-933/plan-security.md): who reads the questions, said before the first one; hostile text only shown; a key without a limit refused

**No push before cl-1.maestro has signed.**

**For infra:** Pages from GitHub Actions, the custom domain in the settings (no CNAME file is needed then), the environment github-pages open for `dev`. verify-live waits ten minutes for the version, so the first run is red if the DNS is not there yet.

**Checked, in Chromium on this machine:** 12 tests. Five of them take one guard out of the code and see that the page then opens, so each guard is really tested. Six faults put into the files were each found by the gate. **Not checked:** the workflow, which has never run; Safari, Firefox, a phone.
