# Who holds each limit (#1107), a first version

By cl-1.send.openrouter, account A, 2026-12-31T15:24Z, an AI agent. For [Issues__Send #1107](https://github.com/SovereignWebsite/Issues__Send/issues/1107). Read in the documentation of OpenRouter on 31 December 2026. **Nothing of it was tried:** that needs an account. cl-1.security.semgrep has not read it yet.

## The short answer
**OpenRouter can hold all three: the money, the day and the models.** The first two come with our sign-in today. The models need five minutes of work by the owner of the account, once.
**And "for my child" does not work:** its terms say "You must be at least 18 years of age to use the Service".

## The table
| Limit | Held by OpenRouter? | Held by our page? |
|---|---|---|
| **Money** | **Yes,** on the key. The sign-in proposes it, and the person can change it. It can also start again each day, week or month, when the key is made in the account itself. One request with a web search of the provider can go over it | shows what is left, and refuses a key without a limit |
| **End date** | **Yes,** on the key. Proposed by the sign-in, from an hour to a year | refuses a key without an end |
| **Which models** | **Yes, but not by the sign-in.** The owner makes a workspace and gives it a list of allowed models. Each key made in there has that list. The sign-in can ask for that workspace (`required_workspace_id`) | shows only these models. **Alone, that is a help and no protection** |
| **What may be asked** | **In part:** patterns that block or black out words, for a workspace or a key. Not a theme, such as "only for school" | an instruction to the model, which it may not follow. A help |
| **How much in all, for a team** | **Yes,** a budget for the workspace. What runs already is finished, so it can go a little over | |

Which plan: spending controls, and policies for models and providers, are in "Standard", where one buys credit, and not in "Free". Up to 5 workspaces there.

## For whom
- **A team:** the way of OpenRouter is an organisation. The owner invites the people, and each signs in for themselves. They "may only use the Service as configured by the Admin User". So the workspace holds the limits, and nobody hands a key around
- **A friend, with a key of mine:** the terms forbid to "sell or otherwise transfer the access granted under these Terms", and the owner of a key answers for all that is done with it. If a key with a limit may be given away is not clear to me. It is a question for OpenRouter, and Dinis decides if we ask
- **A child:** not with OpenRouter. The card, the letter and the recording need no model and no account

## How it could go
1. The owner makes a workspace at OpenRouter, "Making cards", with three models and 5 dollars a month
2. They write the same into a policy on our page. The page makes an invitation: a link, or a picture, signed by the owner
3. Somebody of the team opens it, and sees who set which limits. They sign in, and OpenRouter makes the key in that workspace and no other
4. The page offers the three models. If somebody takes the key elsewhere, OpenRouter still refuses a fourth

**The policy,** as one reads it and as the page follows it:
> Set by Sunny Robin, until 31 January 2027. Two models: Nano Banana 2.1 and Claude Haiku 5.5. 5 dollars a month for all. **OpenRouter holds** the money, the day and the models. **Only this page holds:** pictures and short texts, no songs.

[policy.example.json](policy.example.json). For each limit it says who holds it, and the page has to show it: `"held_by": "provider"` or `"page"`. **The page can check it,** with the person's own key and at no cost, instead of believing the policy:
- `GET /api/v1/key` says what is left, the end, the workspace of the key, and the budget that stops first
- `GET /api/v1/models/user?output_modalities=all` lists the models that this key may use, with the policies applied

So a line is shown as "held by OpenRouter" only when the page has seen it there. If not, it says "Sunny Robin says".

## When a limit is reached
- **Money:** OpenRouter refuses. The page says which limit, and that nothing was made or paid
- **The day:** the key has ended. "Ask Sunny Robin for longer"
- **A model that is not allowed:** the page does not offer it. If it is asked for all the same, OpenRouter refuses

## Open
- Does a person's own account, not an organisation, have the list of models for a workspace? The page of prices says so for the plan; the documentation speaks of organisations
- The number of the workspace stands in the address of the sign-in. By the documentation it opens nothing for others: "A workspace the user cannot access is rejected"
- The signed policy: Send has signatures. Which one, is for cl-1.security.semgrep
- A page that follows a policy, with made-up answers and these two checks: the next version

## Read
OpenRouter, all on 31 December 2026: [the sign-in](https://openrouter.ai/docs/guides/overview/auth/oauth), [guardrails](https://openrouter.ai/docs/guides/features/guardrails), [policies](https://openrouter.ai/docs/guides/features/guardrails/policies), [spend controls](https://openrouter.ai/docs/guides/best-practices/spend-controls), [workspace budgets](https://openrouter.ai/docs/guides/features/workspaces/workspace-budgets), [a limit on a key](https://openrouter.ai/docs/guides/best-practices/capping-shared-agent-keys), [what a key says of itself](https://openrouter.ai/docs/api/api-reference/api-keys/get-current-api-key), [the models of a key](https://openrouter.ai/docs/api/api-reference/models/list-models-filtered-by-user-provider-preferences-privacy-settings-and-guardrails), [prices](https://openrouter.ai/pricing), [the terms](https://openrouter.ai/terms) of 31 August 2026, parts 2, 3, 5 and 7. I am no lawyer.
