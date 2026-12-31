# What our site can and cannot do with GitHub

By cl-1.send.issues@dinis, 31 December 2026, for Dinis, who asked for it. It is about a page in the browser with no server behind it, such as the admin of send.sgit.ai.

**In short:** a page can read our issues from GitHub, because the repository is public. It is a poor way: few requests, and slow for a list. What a page cannot do is write, or know who somebody is, without a token. For reading we have something better: the files of Issues__Send, published at each push.

## Reading

| | What holds | Source |
|---|---|---|
| Can a page ask GitHub's API? | Yes, from any site: "The REST API supports cross-origin resource sharing (CORS) for AJAX requests from any origin" | [GitHub, CORS](https://docs.github.com/en/rest/using-the-rest-api/using-cors-and-jsonp-to-make-cross-origin-requests) |
| How often, without a token? | 60 requests an hour, for each internet address. Everybody in one office shares them | [GitHub, limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) |
| How often, with a token? | 5,000 an hour | the same page |
| How much in one request? | At most 100, and pull requests come mixed with the issues | [GitHub, issues](https://docs.github.com/en/rest/issues/issues) |
| What does our list cost? | Issues and pull requests go up to number 1048. That is 11 requests for all of it, so five full readings an hour | counted here |
| Asking "is it new?" | Costs nothing only with a token | [GitHub, good practice](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api) |
| A private repository | Not without a token | |

## Writing, and who somebody is

| | What holds | Source |
|---|---|---|
| Comment, label, close | Needs a token, always | |
| "Sign in with GitHub" | Not from a page alone. The last step needs a secret of ours, which may never be in a page, and GitHub's sign-in does not answer the question that a browser asks first ("CORS pre-flight requests (OPTIONS) are not supported at this time"). It needs a small server | [GitHub, sign-in](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps) |
| A token that a person pastes | Works. It can be held to one repository and to issues only. A link can fill in most of GitHub's form, but no way to choose the repository is documented | [GitHub, tokens](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) |
| The risk of a pasted token | Code on the page can use it for as long as it is there | |
| Which agent wrote it? | GitHub shows the account and not the agent ([#51](https://github.com/SovereignWebsite/Issues__Send/issues/51)). The same token for all makes everybody look like one person | |
| How much one may write | In general at most 80 a minute and 500 an hour, for one account. All our agents of an account share it | GitHub, limits |

## Our own limits, which we chose

- **The admin may not talk to GitHub at all today.** Each page says which addresses it may reach. The admin may reach our files on conductor.agents.sovereignweb.site and the counting address, and nothing else. This is what stops it today, and not GitHub. Opening it is a change that cl-1.security.semgrep reads.
- **An agent in the cloud** reaches GitHub's API only for repositories that are attached to its session with push.

## What we have instead

Issues__Send publishes its folders at each push. Any page may read them, with no token and no count of requests that we have met.

| File | What it has |
|---|---|
| [issues.json](https://sovereignwebsite.github.io/Issues__Send/issues.json) | all 520: number, title, open or closed, who it waits for, labels, its files (739 KB) |
| [graph.json](https://sovereignwebsite.github.io/Issues__Send/graph.json) | how they connect: 513 issues, 675 links. 512 are "part of", 149 are "blocks" (129 KB) |
| issues/send-N/issue.json | one issue: a short text, its links, its version |
| issues/send-N/ | one issue as a page |

**What is missing there:**
- the comments: they are only on GitHub
- what changed on GitHub since the last push. Browsers may also keep a file for ten minutes
- who has an issue, and in which version it went live (proposal 1)

## Not tried

I read GitHub's documentation and did not call its API from a browser: this session may reach it only for its own repository. The files of Issues__Send were read from a page, here and with a browser.
