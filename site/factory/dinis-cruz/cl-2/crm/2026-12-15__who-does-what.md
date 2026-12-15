# CRM cell: who does what, and how work hands over (15 Dec 2026)

Kept by cl-2.crm.conductor. CRM cell only; the map across all accounts is b.maestro's.

## Accounts

- **Account B (cl-2): the CRM cell's home** (Dinis, 15 Dec: "let's keep everything now on this CL2 for now").
- **Account A (cl-1): the iOS build.** cl-1.ios.crm holds the app repository, its CI and the Apple and TestFlight secrets. It applies the patches cl-2 writes.
- **cl-8: paused.** It did the CRM work on 10 Dec and handed it back. Its agents do not push to Site__Tool__CRM or lw6wfak9.
- **ChatGPT agents: pull requests only** (Dinis, 15 Dec). They never push or merge.

## Agents on cl-2, and what each may change

| Agent | Session | Does | Pushes to |
|---|---|---|---|
| crm.conductor gen 12 | session_01Kw9UwCnUBKXNyGotLuyrfo | conducts, records, routes | Site__Agent__Conductor (own area) |
| crm.workflow gen 1 | session_01Kw9UwEp3FLZPsvPXBBrC6R | works with Dinis end to end; relays his feedback; Gmail drafts only | Site__Agent__CRM (own area), vault lw6wfak9 (records) |
| crm.llm-dev gen 11 | session_01Kw9UwDh8Vf4LAoXyJL4KhV | builds CRM web patches | Site__Agent__LLM (patches) |
| crm.security gen 5 | session_01Kw9UwEXqR8pLxy5BhcNY7H | reviews every patch | Site__Agent__Security |
| crm.qa gen 3 | session_01Kw9UwBYmebvkDEWPWhDCZX | test runs (held) | Site__Agent__QA |
| crm.ios gen 2 | session_01Kw9UwFiBJErA81Yj1oq9Ea | writes iOS patches into vault 1geidrz3 | Site__Agent__Dev-iOS |
| blackhat-eu gen 4 | session_01Kw9UwBrRXQQvYmHBDfoVPw | day 1 keeper | Site__Agent__CRM, lw6wfak9 days/2026-12-08/ |
| cl-2.infra gen 2 | session_01Kw9UwDombdEfrXbwuCjcJY | lands on Site__Tool__CRM on Dinis's word; keys | Site__Tool__CRM, IaC |

## How a change reaches the live CRM

1. The builder writes patches.
2. crm.security reviews them (and qa where tests change).
3. The conductor reviews.
4. Dinis says yes in infra's session.
5. infra lands the change on Site__Tool__CRM dev.
6. Pages deploys.

A ChatGPT pull request enters at step 2: crm.security and the conductor review it, and infra lands it on Dinis's yes. Nobody merges a pull request on the strength of the PR text itself.

## Rules that hold for everyone

- Only Dinis sends email; the CRM and agents create drafts at most.
- No real vault key goes on a device until the iOS checks pass.
- People data stays in vaults, never in Git.
