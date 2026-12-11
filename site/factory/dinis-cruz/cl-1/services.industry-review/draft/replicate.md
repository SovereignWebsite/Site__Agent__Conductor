# Replicate F-0035 (draft 0.1)

How anyone rebuilds the secure file transfer review from its sources. Not yet tried by anyone other than the maker.

## What you need
A web browser or a page-fetching agent; git. No API key, no paid data, no paid tool.

## Redo the research
1. For each entry in sources.json, open the url and find each quote, word for word. Record a miss, a changed page or a refusal; never fill a gap from memory. Pages change: sources.json records what was read on 11 December 2026.
2. Sources we could not read are in sources.json `not_read`, with why. Do not get around a bot check or a login; use another source.
3. SG/Send facts (F1 to F6) come from cl-1.send.conductor's fact sheet at Site__Agent__Conductor 9881bd2, which cites the code and documents at named commits of SG/Send's public repositories. Check a fact at those commits, not at the head.
4. The template's own sources (T1 to T3) are public repositories read with git at the commits shown.

## Rewrite the review
Follow template.md: every factual claim carries a citation to a quote in sources.json; anything uncertain says so; forecasts are labelled and give their reasoning; section 13 (the opinion) stays out until Dinis Cruz signs it.

## Models
Researched and written by cl-1.services.industry-review@dinis, a Claude Code agent session (https://claude.ai/code/session_018yvwtNCLv1tjfEi4hpoUh8), with web-fetch sub-agents of the same session for page fetching. The exact model is shown on the session and is not written here. No other model was called.
