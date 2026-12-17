# RiskMandate in practice: the demo (draft)

One self-contained page, `index.html`, no network calls, for the F-0044 live presentation. Arrow keys or the step buttons move through eight steps: start, shape, grant, mandate, delta, barriers (with the four questions on the send row), licence, check it yourself. `?all` shows every step on one page; `#s4` opens a step directly.

- **Fictional:** Example Tea Co., its operations lead, its words and its mandate.
- **Not fictional:** the six grant rows (barrier, evidence, undo, via, control, note), the vocabulary glosses and the six starting-point scenarios, plus the barrier-holder answers on the send row, copied unchanged from the public template vault's build copy in Risk-Mandate/riskmandate.ai (dev 0ca5891, last changed 58ee9b2) `site/vaults/claude-gmail-connector/data/` (grant.json, scenarios.json, vocabulary/; grant read 2026-09-16; CC BY 4.0): the vault oc433z3m that riskmandate.ai/abp-vault-claude-gmail-connector.html renders.
- **Computed in the page:** the delta, with the rules of the product's `data/delta.json`: aligned = wanted and granted; shortfall = wanted, not granted; excess = granted, not wanted, split into refused and never mentioned; unbounded = excess whose barrier is not a boundary. The step 4 heading is built from these computed counts, never fixed text. With Example Tea Co.'s starting mandate it reads "Six it can do. One you asked for. Four nothing bounds.", which happens to equal the public template page's line; change the mandate and it changes.
- **The two barrier switches in step 5:** unticking the send scopes at consent makes `send.message.world` a boundary (the template's words: "unticked, sending would be a boundary"); a prose rule makes `read.credential.host` an expectation, which changes the column and not the count.

The demo script (clicks and lines) is demo/script.md. Still to do: the look with cl-1.design; move to the workplace repository when it exists.
