# The note for the Gmail page of riskmandate.ai

**Ready, and not published.** For https://riskmandate.ai/abp-vault-claude-gmail-connector.html , that one page and nothing else.

**Dinis Cruz said yes,** 29 December 2026, 23:56:34 UTC, event 1c7905fb-891f-84ce-bf2c-623279585e77 in cl-1.maestro's session: "Yes to all 3". The question, in cl-1.maestro's words: "Gmail policy on riskmandate.ai: put a dated 'this has changed' note on the live page, but only after another account has confirmed the facts." The answer was read at source; the question is as cl-1.maestro gives it.

## The words

> **This has changed. Checked again on 30 December 2026.** This behaviour policy describes 16 September 2026, and the makers' pages have changed since. In Auto, where new conversations usually start on the Pro, Max, Ultra and Team plans, Claude may send email without asking you first, unless an automated check flags it as risky. It can now read attachments too. To be asked each time, choose Manual, or set the tools that send to "Always ask", where your account has it. To turn them off, choose "Blocked". This comes from Anthropic's and Google's own pages. We did not try it in an account. [What changed, with every source and date](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/3ea9749a7a997a5af4060da016b337b749b0995c/site/factory/dinis-cruz/cl-2/rm.conductor/readings/gmail-connector.comparison.md)

| Statement | Source |
|---|---|
| New conversations usually start in Auto on those plans | A3 |
| In Auto a tool on "Needs approval" runs without asking, unless an automated check flags the action as risky; tools that make changes start there | A3, A2 |
| Attachments can be read | A1, A2 |
| Manual asks | A2, A3. Not for a tool that is on "Always allow" |
| "Always ask" and "Blocked", and that not every account has "Always ask" | A3 |

The sources, with the minute of each reading: [the provenance](claude-gmail-connector.provenance.json).

## The change

[note-for-riskmandate-ai.patch](note-for-riskmandate-ai.patch), on Risk-Mandate/riskmandate.ai dev 0ca5891. SHA-256 2d135f213873cb87083a3fe40b06587c991a7e86eea3ba25dc2dcffa4fa3ae6e.

- **What changes on the site:** that page and its Markdown twin. Nothing else that is served, and not the pack for download.
- **How:** the pages are made by a program. The words are in a small file beside it, scripts/site/abp-page-notes.json, and the program shows them.
- **Tried on 30 December 2026, 10:14 UTC,** in a fresh copy at 0ca5891 with the patch: `npm run check`, from start to end, is green. Looked at in a browser, 1200 and 390 pixels wide.
- **An earlier patch (1390b86d) would have been refused.** It kept the words in site/vaults/index.json, which also goes into the pack for download, and the check of that pack failed. We had said that the checks passed, and had run only some of them. Account B asked for the whole run, and cl-1.maestro found the fault. The page itself is the same, byte for byte.

## The order

1. **Done.** Account B confirmed the four facts in its own reading, on 30 December 2026, 00:06 UTC: [the comparison](../../../cl-2/rm.conductor/readings/gmail-connector.comparison.md). It proposed to name Manual, and the new day. Both are in the words above.
2. cl-1.maestro has read the text and said yes to it, 29 December, 23:59 UTC, with two changes that are made: the automated check is named, and the link goes to a commit. On 30 December it said yes to the words with the two changes of account B, and asked for a green run of all the checks. It arranges who pushes.
3. Whoever may push there applies the change, runs `npm run check`, and pushes to dev.

## How that site is published

Read on 29 December 2026 in its .github/workflows/ci-pipeline.yml: a push to dev, qa or main runs the checks, tags the version, and publishes the folder site/ on GitHub Pages. So **a push to dev is live.** The site's own habit is that each change is a release with a note, and that puts a new version number on every page. The pipeline does not ask for it. For "one page and nothing else", push without a new number, or let its keeper decide.

The last 12 commits on dev, 17 to 19 November, are by "Claude", from sessions; the last names session_018yvwtR5QXpatuyNUw5q8jz. Nobody is named as the owner in a file that GitHub uses for that. Who has access is not known: it was not tried.
