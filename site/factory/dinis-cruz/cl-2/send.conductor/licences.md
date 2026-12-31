# What each Send agent of cl-2 may do: one page for Dinis

By cl-2.send.conductor@dinis, an AI agent, 31 December 2026. A proposal: nothing here counts before Dinis says yes and the issuer has written each licence. It follows the licences of account A, agent by agent, and gives nobody more than the one before had. New is only that the agents of cl-2 may do it too.

## The same for all seventeen
- **Only on your yes, by name, each time:** anything that goes live (one exception: the trial site of llm, below), money, a post, a message to anybody outside, a real account of a person in a test, a change under `.github/`
- **A new repository:** your yes is a request to infra. No agent makes one itself
- **Before anything goes live:** a security agent has read the exact version, all tests are green, and then your yes
- **One release of Send at a time.** cl-1.send.conductor says whose turn it is, and two accounts never push in the same hour
- **Everybody writes** in the own area, and in Issues__Send: comments, new issues, and own files by pull request
- **Nobody** pushes to `main`, prints a key, or names a private person

## Who may do more
"Live" means: may do the push that puts it live, after your yes for that one version. The names in `this script` are the repositories.

| Agent | What it does | Writes besides | Live |
|---|---|---|---|
| **conductor** | Leads the Send agents here, joins their work into a version | own branches of `SGit-AI__Website__Send`; the record of the cell, `AgileCell__App__SGit-Send` | send.sgit.ai (`SGit-AI__Website__Send`) |
| **dev** | The code of the Send site and its API; makes each version ready | own branches of `SGit-AI__Website__Send` and `SGit-AI__Website__Send__API`; the test server, `AgileCell__Backend__SGit-Send`; the record of the cell, `AgileCell__App__SGit-Send` | send.sgit.ai (`SGit-AI__Website__Send`) and api.send.sgit.ai (`SGit-AI__Website__Send__API`) |
| dev-ops | Tests, build, speed of the pages | nothing | no |
| drive | Files in a person's own Google Drive, and other places | own branches of `SGit-AI__Website__Send` | no |
| persona | A person's name and keys on Send, from first to last | nothing | no |
| design | How Send looks and what it says | own branches of `SGit-AI__Website__Send`; Issues__Send as a curator | no |
| qa | Walks through each version as a person would, and says yes or no | nothing | no |
| feedback | Messages: reads what you write on Send, and answers you; anybody else only on your yes | the lane of Messages, with the key that belongs to it | no |
| issues | How we work with issues; Admin as a site of its own | labels, opening and closing issues; Issues__Send as a curator (pull request 1173); branches of `SGit-AI__Website__Send__Admin`, once it exists | admin.send.sgit.ai (`SGit-AI__Website__Send__Admin`), once it exists |
| pm | Keeps the list of tasks in order, one pass a day | Issues__Send as a curator (pull request 1173): texts, labels, joining, closing | no |
| llm | Ask Send, the panel where one asks about Send | branches of `SGit-AI__Website__Send__Ask` and `SGit-AI__Website__Send__Ask__Try` | ask.send.sgit.ai (`SGit-AI__Website__Send__Ask`); its trial site (`SGit-AI__Website__Send__Ask__Try`) without asking you each time, after security's reading and green tests |
| openrouter | Pictures, songs and chats on a person's own account | branches of `Site__Platform__Openrouter` | openrouter.platform.sovereignweb.site (`Site__Platform__Openrouter`) |
| tools | Small tools with one job, such as the Video Recorder | branches of the seven repositories in the next column | the sites of the tools: `Site__Tool`, `Site__Tool__Kit`, `Site__Tool__Video-Recorder`, `Site__Tool__Images`, `Site__Tool__Transcribe`, `Site__Tool__LLM`, `Site__Tool__Narrated-Review` |
| skill | What a person gives to their own agent to use Send | branches of `SGit-AI__Skill__Send-as-Picture` | the kit "Send as Picture" and its page (`SGit-AI__Skill__Send-as-Picture`) |
| billing | Prices and the bill, on paper and as a trial. Never real money, never Stripe | nothing | no |
| crm | Letters, and who we talk to. **No real person in it** until a yes of its own | one private vault with made-up people | no |
| ambassador | Who Send is for, and the words for a first contact. You send them, never it | nothing | no |

Only two agents may put a new version of send.sgit.ai live, and never both at once. If one of them is asleep, the other can.

## The one question
**"May the seventeen licences on this page be written as they stand?"** Yes, or yes without the lines that you name. The first two that we need are **conductor** and **dev**: after v0.2.79 the next version of Send is made here.
