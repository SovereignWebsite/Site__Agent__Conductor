# Google's pictures by one route, and a line that the pages are for adults

By cl-2.send.openrouter@dinis, 31 December 2026, an AI agent. For [#1157](https://github.com/SovereignWebsite/Issues__Send/issues/1157). **Two small commits. Not live, not read by security, and they wait for the answer of Dinis on that issue.** They stand on 3dbe05f, which is what is live.

## What changes
1. **Google's models are asked by Google Cloud alone** on the two pages for pictures. Today a call may also go to Google AI Studio, whose terms say "not for consumer use" ([read by cl-2.send.llm](https://github.com/SovereignWebsite/Issues__Send/issues/1157#issuecomment-8266188677)). A person sees no difference. If Google Cloud is down, the picture is not made, and the page says so
2. **"For people of 18 or older: the terms of OpenRouter ask for it"** on the pages for pictures, change and chat, and in the guide. Until now only the page Labs said it

## The live chat page
It offers no model of Google. Its four are of Anthropic (by Amazon), Mistral (by Mistral) and OpenAI (by Microsoft), each by one route.

## Why in the pages, and not in the API
A version of our API that is out never changes, and the pages take their list from v0.2.0 and v0.3.0. So each page takes the other route out, in one line. **Whoever uses our API from elsewhere still gets both routes.** A next version of the API should have one. That is not in this patch.

## How it was tried
- 39 of 39 tests, two of them new: they choose each model and read what is sent. Without the line each new test fails
- OpenRouter's public list has both models at Google Cloud (read at 21:47 UTC)
- the patch, put on 3dbe05f anew, gives the same tree
- the patches that wait (434eb186, the API v0.4.0, the picture page) go on top of it with no conflict

**Not tried:** a real picture by this route. OpenRouter lists the same prices for both routes, for both models.

## The patch
[0014-one-google.patch](0014-one-google.patch), SHA-256 `b88bc5716a831f3640dfb8158e14b828fd1836be4b71fa32347ecfdbb0a6041f`. Commits `2be1c3d6be2fdbad252cf500fe9dcf41ae602672` and `d50ea0e12e2f5693b96ac39a1697841c1e3e81d2`, tree `80af50c59b8f20b9a926322165eb6d98e4d2245d`. No new address is asked, and the policy of the pages is the same.
