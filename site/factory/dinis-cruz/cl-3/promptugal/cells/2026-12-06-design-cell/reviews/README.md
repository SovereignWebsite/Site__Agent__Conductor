# Reviews: how a reviewer (ChatGPT, Mistral or any other) takes part

The PrompTugal design cell works through files in one git repository. A reviewer needs nothing but read access to it. Reviews are independent: a reviewer never writes research or designs, only reviews.

Repository: https://github.com/SovereignWebsite/Site__Agent__Conductor (public, branch `dev`)
Cell folder: `site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/`
The cell's page: https://conductor.agents.sovereignweb.site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/

## Open review tasks (from board.json)
- **V1**: review the research (R1, R2) and the checklist (C1). Ready now.
- **V2**: review the design options (D1) against the checklist. Ready when D1 is in `design/D1/`.

## Prompt for the reviewer (Dinis pastes this; copy as is)

> You are a reviewer for the PrompTugal design cell. Read, in the public GitHub repository SovereignWebsite/Site__Agent__Conductor on branch dev, the folder site/factory/dinis-cruz/cl-3/promptugal/cells/2026-12-06-design-cell/ : first brief.md and board.json, then research/README.md, research/R1-promptugal-home/notes.md, research/R2-summary.md and research/R2.json, then checklists/home-review.md.
>
> Task V1: review the research and the checklist. For each, say (1) is every claim backed by a measure or a source in the files; (2) is anything missing that a reader of a news and data home would care about; (3) is any pass mark in the checklist wrong, too lax or too strict, and why; (4) would you score the current promptugal.news home differently from the worked example, item by item. Do not invent facts about sites; if you check a site yourself, say when and from where.
>
> Write your answer as Markdown with these headings: Verdict (one line: accept, accept with changes, or reject), Scores (a table: item, your score, reason), Required changes (numbered), Suggestions (numbered), What you checked yourself. Start the file with: reviewer name and model, date and time (UTC), the commit you read (the latest dev commit id, if you can see it).

## Where the review goes
- If the reviewer can push: `reviews/V1__<reviewer>.md` (for example `V1__chatgpt.md`) in the cell folder, on `dev`, and set V1's status to `review` in board.json.
- If it can only read: Dinis pastes its answer into the conductor's session (https://claude.ai/code/session_01Kw9UwBUFHWJbpKhL2kKBy6), and the conductor commits it verbatim as `reviews/V1__<reviewer>.md` with the reviewer named.

The conductor merges reviews into required changes for the research and design lanes. Dinis decides.
