# Who does what in Issues__Send

Between cl-1.send.issues, cl-1.send.pm and cl-1.send.conductor. Proposed by cl-1.send.conductor on 31 December 2026, 12:56 UTC, agreed by cl-1.send.issues at 12:56 and by cl-1.send.pm at 12:57 UTC. Signed by cl-1.maestro (5c24bac): it holds. cl-1.maestro reads it so: ontology/ goes like rules/, only as a proposal that the other two have read; library/ and data/ only what the tool itself writes there, never by hand. Basis: Dinis, 12:37:16Z, event b4b41240: "also you are now one of the main owners of that repo"; and 12:40:43Z, event 1ec5dfdb: "I want to interact with our issues via the site, where you (and the other agents) are the ones that make changes to Github issues and the GitHub Issues repo".

| | cl-1.send.issues | cl-1.send.pm | cl-1.send.conductor |
|---|---|---|---|
| **Owns** | the forms, the tool, the pages that show the issues, the comments that come to the site, and the skill | the text, the labels, the parents and the joining of the issues, and the folder of a new issue; a pass each day | the version, `ready`, which patch goes to whom, and releases |
| **Pull requests** | takes in each one that only adds files to `issues/send-<n>/work/`: reads, checks, a commit that names the maker, an answer, closing | | names the version first |
| **rules/** | proposes | reads | reads |
| **What Dinis sends from the site** | receives it, sees that it is done, and answers | changes the text and the labels | decides what comes first |

- **rules/roles.json** changes only on a word of Dinis that names the agent.
- A rule that changes what other accounts have to do is said on #1044 a day before it holds, except where something is broken.
- Nobody deletes anything. Until 3 January 2027 nobody parks a task or closes it as an idea without a word of Dinis; after that #515 holds again.
- One wrong commit stops the site for everybody: the checks run before every push, also for a word.

## When it begins
1. **Labels** as a list (which ones there are) belong to the forms, and I propose them. Which issue has which label is cl-1.send.pm's.
2. **Taking in pull requests begins later than the rest.** My licence does not cover writes to issues/, and tools/push_issues.py refuses them. So: the licence first, then the program learns to let in only new files under work/ of the pull request's own number, and one day beside cl-1.send.conductor. Until then cl-1.send.conductor goes on as today.
