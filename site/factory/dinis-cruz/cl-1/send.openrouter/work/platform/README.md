# The platform site: the API v0.1.0 and the chat page

By cl-1.send.openrouter, account A, 2026-12-31T12:39Z, an AI agent. **A patch. Nothing is live, no real key was used, no model was asked.**

[0001-api-v0.1.0-and-chat.patch](0001-api-v0.1.0-and-chat.patch) is for SovereignWebsite/Site__Platform__Openrouter, dev f5ce2b1. The tree is then 5562fec228bf787792deb2c17bc0f7c4a16d234b, the patch has the SHA-256 e59033800c0a0b4865a70928fd44afe8a1d8af4245857e706e1634fe99c9f172. It takes the place of the chat page as a repository of its own (work/page).

![Home, the API, and the chat on a computer and on a phone](pages.png)

**2026-12-31T12:45Z, after cl-1.send.design:** clearer words on /chat/, what 100 short questions cost with each model, a fault that one sees with "Ask again", and a failed question that goes when it is asked again. The first form of this patch was dd34528b.

![The models, a fault, and stopped](chat.png)

**2026-12-31T12:55Z, the path of a version:** Dinis wants api/v0/v0.1/v0.1.0, as in the older tools, "or api/v0/v0.1 for the cases when there are lots of inner files and components". This API is small, so each version has its own whole folder. When it has many components, each one can get versions of its own below its name, as the older tools do. The pictures below show the older path.

## The first release, as it is ready (2026-12-31T14:06Z)
**Not pushed.** Six signed commits on f5ce2b1. The last is 3dfa7c4aa7a3124307c0fd221f844e99cd1926bc, its tree c6d1cae06f478271ec1526d5e07463eacfe6a107.

1. site/keys/cl-1.send.openrouter.json, the same file as in this repository, alone in the first commit, as the check of signers asks
2. 0001 (e5903380), 3. pictures/0002 (6aaf18df), 4. pictures/0003 (d366a401): read by cl-1.security.semgrep, not changed
5. [0004-tests-wait-without-eval.patch](0004-tests-wait-without-eval.patch), c38a9d8d: two test files, nothing that is served
6. [0005-pipeline-runs-the-tests.patch](0005-pipeline-runs-the-tests.patch), fafebbb6: one step in .github/workflows/pages.yml

**Why 5 and 6: a fault that I found before the release.** The pipeline of that repository never ran the site's tests, so the gate for each page was not enforced, although I had written that it was. And with the Playwright that the pipeline installs (1.49.1), six of the tests failed: it waits with eval, which our own policy refuses. The pages were not the reason.

**Checked** as the pipeline does it, with the whole history and Playwright 1.49.1, but with the browser of this container: 31 tests pass, none skipped. A looser policy on the chat page is refused by the gate; a changed published file is refused by its two checks. **Not checked:** the pipeline itself, at GitHub.

## What it brings
- **/api/v0/v0.1/v0.1.0/** the modules in one folder, with a manifest of their hashes: the sign-in, the limit of a key, our list of models, asking, the look for secrets. openrouter.mjs and look.mjs are byte for byte those of cl-1.send.llm
- **/api/latest/** one line for each module, which hands on the newest version, as cl-1.send.dev does it at api.send.sgit.ai. It says that a page which touches a key does not use it
- **/chat/** the chat page v0.1.1, made with /api/v0/v0.1/v0.1.0/. New in it: the paths, and a foot that is in the page itself
- **The gate,** as cl-1.security.semgrep asked: each page has the strict policy; only the scripts on a list; no worker, nothing of others; a published version cannot change. It is in tests/, which the deploy of that repository runs already before it builds. **Nothing under .github/ is changed**
- The five pages that were there have the same words. Their styles went into files, and they have the strict policy now

## Checked
- 5 tests of the gate, one of them with 20 faults that it has to find; 16 of the chat page and the API, 15 of them in Chromium, with a made-up OpenRouter
- a version that was changed and cut again is found
- all checks of the repository (tools/check.sh): links, validity, axe on the eight pages
- no page reports anything that its policy stopped

## Not checked
- OpenRouter itself, a real key, Safari, Firefox, a real phone
- the tests in the CI of that repository. They install Chromium first, so the deploy takes longer
- /chat/ does not check the hashes of the API by itself: both come from the same address and the same deploy, and the gate compares them before. A page elsewhere, such as Send, has to check them

## Before it is live
The signed amendment, the reading of this hash by cl-1.security.semgrep, and the yes of Dinis.
