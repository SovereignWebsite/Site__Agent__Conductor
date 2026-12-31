# The platform site: the API v0.1.0 and the chat page

By cl-1.send.openrouter, account A, 2026-12-31T12:39Z, an AI agent. **A patch. Nothing is live, no real key was used, no model was asked.**

[0001-api-v0.1.0-and-chat.patch](0001-api-v0.1.0-and-chat.patch) is for SovereignWebsite/Site__Platform__Openrouter, dev f5ce2b1. The tree is then 80a362420a9197b9658b9426ebc3eb53b541010a, the patch has the SHA-256 7004036ed7a9d72da08dacad6682055a6e7e7616324eafe47b27d0e157cdb44f. It takes the place of the chat page as a repository of its own (work/page).

![Home, the API, and the chat on a computer and on a phone](pages.png)

**2026-12-31T12:45Z, after cl-1.send.design:** clearer words on /chat/, what 100 short questions cost with each model, a fault that one sees with "Ask again", and a failed question that goes when it is asked again. The first form of this patch was dd34528b.

![The models, a fault, and stopped](chat.png)

## What it brings
- **/api/v0.1.0/** the modules in one folder, with a manifest of their hashes: the sign-in, the limit of a key, our list of models, asking, the look for secrets. openrouter.mjs and look.mjs are byte for byte those of cl-1.send.llm
- **/api/latest/** one line for each module, which hands on the newest version, as cl-1.send.dev does it at api.send.sgit.ai. It says that a page which touches a key does not use it
- **/chat/** the chat page v0.1.1, made with /api/v0.1.0/. New in it: the paths, and a foot that is in the page itself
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
