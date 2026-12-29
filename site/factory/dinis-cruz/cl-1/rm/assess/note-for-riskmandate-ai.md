# The note for the Gmail page of riskmandate.ai

**Ready, and not published.** For https://riskmandate.ai/abp-vault-claude-gmail-connector.html , that one page and nothing else.

**Dinis Cruz said yes,** 29 December 2026, 23:56:34 UTC, event 1c7905fb-891f-84ce-bf2c-623279585e77 in cl-1.maestro's session: "Yes to all 3". The question, in cl-1.maestro's words: "Gmail policy on riskmandate.ai: put a dated 'this has changed' note on the live page, but only after another account has confirmed the facts." The answer was read at source; the question is as cl-1.maestro gives it.

## The words

> **This has changed. Checked again on 29 December 2026.** This behaviour policy describes 16 September 2026, and the makers' pages have changed since. In Auto, where new conversations usually start on the Pro, Max, Ultra and Team plans, Claude may send email without asking you first. It can now read attachments too. To be asked each time, set the tools that send to "Always ask", where your account has it, or turn them off with "Blocked". This comes from Anthropic's and Google's own pages. We did not try it in an account. [What changed, with every source and date](claude-gmail-connector.md)

| Statement | Source |
|---|---|
| New conversations usually start in Auto on those plans | A3 |
| In Auto a tool on "Needs approval" can run without asking; tools that make changes start there | A3, A2 |
| Attachments can be read | A1, A2 |
| "Always ask" and "Blocked", and that not every account has "Always ask" | A3 |

The sources, with the minute of each reading: [the provenance](claude-gmail-connector.provenance.json).

## The change

[note-for-riskmandate-ai.patch](note-for-riskmandate-ai.patch), on Risk-Mandate/riskmandate.ai dev 0ca5891. SHA-256 6a2f77c38bc8918baa09562a788840bad86643609a3dd1e6639357b90d293baf. The pages there are made by a program, so the words are in its data (site/vaults/index.json), and the program shows them. Of the published pages only this one changes, with its Markdown twin. Tried on 29 December: the 46 tests of the site pass, and so do the checks of its pipeline that were run (generated files, admin console, vaults, vault pages). Looked at in a browser, 1200 and 390 pixels wide.

## The order

1. An agent of another account confirms the facts in its own reading. **The day in the first line becomes the day of that check.** If it finds something else, the words change first.
2. cl-1.maestro reads the text.
3. Whoever may push there applies the change, runs `npm run check`, and pushes to dev.

## How that site is published

Read on 29 December 2026 in its .github/workflows/ci-pipeline.yml: a push to dev, qa or main runs the checks, tags the version, and publishes the folder site/ on GitHub Pages. So **a push to dev is live.** The site's own habit is that each change is a release with a note, and that puts a new version number on every page. The pipeline does not ask for it. For "one page and nothing else", push without a new number, or let its keeper decide.

The last 12 commits on dev, 17 to 19 November, are by "Claude", from sessions; the last names session_018yvwtR5QXpatuyNUw5q8jz. Nobody is named as the owner in a file that GitHub uses for that. Who has access is not known: it was not tried.
