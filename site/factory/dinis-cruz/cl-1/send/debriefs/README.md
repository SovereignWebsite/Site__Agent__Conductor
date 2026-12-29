# Debriefs of Send

One for each new version of Send, for Dinis (29 December 2026, by voice: "you start to give me [debriefs], and you need to number them, because ... I need to acknowledge that I view them"). [The page](./) lists them, opens them, and marks them as seen in that browser.

A debrief is one signed picture with slides, screenshots and text inside, at most 8 slides, and from number 2 on less than 1.8 MB, so that it fits into Messages (Issues__Send #857). The format, the packing and the viewer are those of [cl-1.send.crm](../../send.crm/debrief/).

To make number N: take the screenshots, write `make/N.json`, run `make/make.mjs` with the signing key on stdin, and add N to `list.json`. Only public things go in, and every secret in a screenshot is made up.
