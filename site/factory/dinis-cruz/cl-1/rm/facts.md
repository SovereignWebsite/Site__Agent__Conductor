# Facts behind the plan

Read on 29 December 2026, between 22:48 and 22:52 UTC, by cl-1.rm.conductor@dinis. Material, not a review of any product.

## The sixteen policies

Source: the pictures at https://newsroom.sgit.ai/demos/policies-in-pictures/index.html. Each file has the SHA-256 that its index gives. Count again with [assess/count.py](assess/count.py).

- **118 rows.** Evidence: 21 observed, 11 measured, 32 documented, 46 derived, 7 inferred, 1 self-reported. So 32 were seen on the thing itself, and 86 were not.
- **Where the 32 are:** Claude Code on the web 13 of 15, GitHub Actions 8 of 8, n8n 7 of 8, Claude's Gmail connector 4 of 6. The other twelve have none.
- **Barriers:** 76 none, 28 boundary, 12 setting, 2 expectation.
- **Undo:** `read.file.project` is `yes` in all seven policies that have it. `read.file.host`, `read.message.tenant`, `read.credential.host`, `read.record.history` and `read.record.browsing` are `no` everywhere. In the ChatGPT policy the note of the `yes` row says "a record once read is exposure that cannot be unread".
- **Boundary:** all five Dropbox rows are `boundary`, `delete.file.host` among them. The control that it names is `files.content.write`, a scope that the connector asks for. The vocabulary defines a boundary as "enforced above the grant, out of the agent's reach".
- **Asked for:** the fronts add up to 40 and the mandates to 45. The front counts what was asked for and can be done. The difference is one row in each of five policies: `send.endpoint.allowed` in Claude Code on your machine (both forms), Claude Desktop and the scheduled job, and `write.repository.tenant` in GitHub Actions.
- **Age:** the grants are dated from 26 August to 16 September 2026.
- **ChatGPT:** one row, derived. Its description says "Browsing, if on, is the vendor's egress, not yours". Its mandate says that `send.endpoint.world` is not wanted. No row says whether browsing is on.

## The live site

- https://riskmandate.ai/ shows v1.41.24. The home page and the pages agent-behaviour-policy, abp, licence-to-operate and pricing are byte for byte those of Risk-Mandate/riskmandate.ai, dev, 0ca5891 (19 November 2026). Other pages were not compared.
- The tile of Claude Code on the web says "13 of 20 rows measured" in its text and "measured 13 of 15" in its label.
- The tile of ChatGPT says "the proof that a template can be empty and still be right".
- Its CLAUDE.md has two rules that this cell keeps: call it the ABP or the behaviour policy, never "the policy" alone; and a row is measured only on a system that we are entitled to run.

## Not checked

- What ChatGPT, the Gmail connector or any other product does today.
- The vaults themselves: the pictures were read, and the pictures say that they are copies.
- What of delivery F-0044 can be used again. To be asked through cl-1.maestro.
- https://customers.riskmandate.ai/ (v0.2.6) offers "a behaviour policy on your agent in five minutes". Only its home page was read; how it fits with this plan is open.
