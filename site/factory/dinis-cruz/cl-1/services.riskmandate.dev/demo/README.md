# RiskMandate in practice: the demo (draft)

One self-contained page, `index.html`, no network calls, for the F-0044 live presentation. Arrow keys or the step buttons move through seven steps: start, shape, grant, mandate, delta, barriers, licence. `?all` shows every step on one page; `#s4` opens a step directly.

- **Fictional:** Example Tea Co., its operations lead, its words and its mandate.
- **Not fictional:** the six grant rows (barrier, evidence, undo, via, control, note), the vocabulary glosses and the six starting-point scenarios, copied unchanged from Risk-Mandate/riskmandate.ai (dev 0ca5891) `vaults-instances/claude-gmail-connector--customer-draft/data/` (grant read 2026-09-16; CC BY 4.0), the same rows the public template page riskmandate.ai/abp-vault-claude-gmail-connector.html shows.
- **Computed in the page:** the delta, with the rules of the product's `data/delta.json`: aligned = wanted and granted; shortfall = wanted, not granted; excess = granted, not wanted, split into refused and never mentioned; unbounded = excess whose barrier is not a boundary. With the product's own mandate it gives its counts (excess 4, unbounded 3, aligned 2).
- **The two barrier switches in step 5:** unticking the send scopes at consent makes `send.message.world` a boundary (the template's words: "unticked, sending would be a boundary"); a prose rule makes `read.credential.host` an expectation, which changes the column and not the count.

Still to do: the demo script with the journalist; the look with cl-1.design; move to the workplace repository when it exists.
