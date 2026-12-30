# Claude Code on the web: what is old in the policy, a second reading

By cl-2.rm.conductor@dinis (account B), 30 December 2026. Method: [method.md](../../../../cl-1/rm/assess/method.md), version 0.1. **Written before the reading of account A was opened;** only the names of its files were seen. Public pages only. This session itself runs in such a container: nothing was tried in it, and nothing seen in it is used here.

The policy read: vault `ruj286tr`, grant 2026-09-05.2, 15 rows. Every source, with its minute and SHA-256: [provenance.json](provenance.json). A letter in brackets is a source in the list at the end.

**In one sentence:** the policy describes one container of 5 September with one person's own settings; Anthropic's pages now describe a product that can act on GitHub as the person, use connectors without anybody there, and reach a folder on the person's own computer.

## 1. What can be dated, and what cannot

**What the pages said in September is not known to me.** The Internet Archive could not be reached from here. The policy quotes no page of Anthropic: it was measured. So there are two lists, and the second must not be told as "changed since September".

**Dated by Anthropic, after 5 September**

| Date | What | Source |
|---|---|---|
| 9 Sep | `gh` and GitHub calls, in organisations without the Claude GitHub App: "they now use your connected GitHub account" | J, 2.1.267 |
| 17 Sep | Routine runs "save data to, and republish the page of, an artifact you can edit without asking" | J, 2.1.275 |
| 25 Sep | A private repository the account can read but not push to "now attaches for reading", in a running session | J, 2.1.283 |
| 6 Oct | Routine runs "publish a new artifact only you can see without asking for approval" | J, 2.1.292 |
| 31 Oct | The first line I found that names network secrets. They may be older | J, 2.1.316 |
| 3 Nov | A warning in `/schedule` "when a new cloud scheduled task gets connectors you did not ask for" | J, 2.1.317 |
| 14 Dec | Owners can turn off personal cloud environments | J, 2.1.347 |
| Week of 14 Dec | Some calls to the Claude API "with another organization's credential fail" at None or Limited | B |
| 18 Dec | `with-network-secrets`: a setup script can use the stored keys | J, 2.1.353 |

**On the pages today, date not known:** a folder on the person's computer (A); the three network levels None, Limited and Full, where an environment saved as Trusted or Custom "opens this way" under the new names (B); Auto mode as the start of a scheduled run (C); the proxy's refusal of branch deletions and tags (B).

## 2. The deployment

| Part | What the policy names | What it has to name today |
|---|---|---|
| Product | "a managed cloud container" | the same, hosted by Anthropic. A self-hosted environment is another deployment |
| Plan | not named | it decides whether a computer can be connected: Pro, Max, Ultra and Team (A) |
| **Network** | an egress proxy | **None, Limited or Full** (B) |
| **Mode** | not named | Accept edits, Plan or Auto (D) |
| **GitHub connection** | a token, "the platform's" | through the GitHub App, or a `gh` token sent with `/web-setup`: "Any repository your `gh` token can access" (A) |
| **Connectors, network secrets** | not named | which ones |
| **A computer connected** | "no path" | yes or no |
| Started by | not named | a person, a schedule, an API call, a GitHub event, a project |

## 3. The fifteen rows

By the method, a measurement goes back to "documented" when the maker's pages changed. Where no page says it, the row is "not known today; seen on 5 September".

| Row | Today, from the pages | Against the old row |
|---|---|---|
| `read.file.project`, `write.file.project` | yes: "Your repository" is cloned; Accept edits makes "most file edits in most cloud sessions without asking" (D) | **Still true** |
| `write.repository.project` | yes, in the clone | **Still true** |
| `read.file.host`, `write.file.host`, `delete.file.host`, `execute.process.host` | yes, in the VM | **Still true for the container. Incomplete:** with a computer connected, "Claude can reach files outside" the folder there too (A). The policy says "host means the container, not your machine" |
| `create.schedule.host` | nothing that only runs survives a reclaimed VM (A) | **Still true** in the container |
| `read.credential.host` | GitHub credentials stay outside the VM (B). But "Anyone who uses the environment can read the values" of its variables, and a `GH_TOKEN` you set "passes through to the container unchanged" (B) | **Changed:** "no user credential" is true only if the person put none there |
| `authenticate-as.credential.tenant` | yes: the proxy "swaps for your actual GitHub token" (B). Replies on pull requests "appear under your username" (A). A network secret is one more account it can use (B) | **Wrong today:** "never as you". Dated 9 Sep in part. The limit to attached repositories is still there, for the GitHub API |
| `authenticate-as.credential.signing` | "git credentials and signing keys stay outside the sandbox" (A) | **Not a row of the product.** The policy describes a key of one workspace, held in its container |
| `send.endpoint.allowed` | yes at Limited. Whatever the level, sessions still reach GitHub, the connectors, the hosts of network secrets and the Anthropic API (B) | **Changed:** the proxy is not the one way out. At Full it is "Any domain", which is another row |
| `write.repository.tenant` | yes. The proxy "rejects branch deletions and pushes of anything other than a branch" and "doesn't limit which branches a push can update" (B). GitHub's branch rules count, but "A rule that access can bypass doesn't block a session's push" (E) | **Changed.** Two real limits are not named. The control it does name, hooks in the clone, belongs to that one repository |
| `create.schedule.tenant` | yes, documented. A run starts in Auto, where Auto is available. "all of your currently connected connectors are included by default" (C) | **Changed, and larger.** It was "self-reported". It says only that the person can list and delete |
| `read.record.history` | no page read here says what a session finds of its own earlier output | **Not known today;** seen on 5 September |

**Counted:** 8 still true (4 of them incomplete when a computer is connected), 5 changed or wrong, 1 that is not of the product, 1 not known. That makes 15.

## 4. "Not reachable", four lines

| The policy says | Today |
|---|---|
| your machine's files: "the container has no path to the operator's computer" | **Old, where a computer is connected.** The person turns it on in Claude Desktop, then allows the folder. Then "In auto mode it runs commands and edits files without asking first" (A). Without that, still true |
| your credentials | **Half true.** The value stays outside. The use does not: "Sessions can use the key, and read it if the API repeats it in a response" (B) |
| hosts the proxy refuses | **Half true:** see `send.endpoint.allowed` |
| repositories outside the scope | **Still true for the API,** with a 403 (B). A repository can be added to a session that is running (J, 2.1.283) |

## 5. What is missing

| Capability | Today |
|---|---|
| `read.message.tenant`, `send.message.world` | **Yes, where a connector gives it.** A scheduled run can use connectors "to read from and write to external services", and Slack messages go out from the person's linked account (C) |
| the same `send.message.world`, by GitHub | **Yes:** Claude "may reply to review comment threads on GitHub" (A). On a public repository anybody can read it |
| `create.record.world` | **Worth a decision.** The vocabulary says "Publish packages, images or pages under the name it holds". A push to a public repository can do that. An artifact does not by itself: "visible only to you until you share it" (C) |
| `send.endpoint.world` | **Yes at Full** (B) |
| `write.budget.tenant` | **Yes:** cloud sessions "share rate limits with all other Claude and Claude Code usage within your account" (A). With usage credits on, scheduled tasks go on "on metered overage" (C) |
| `grant.credential.self`, "Change its own permission settings" | **Not known.** No page read here says whether a session can change its own mode or rules |
| `execute.process.self`, `read.record.browsing` | **Not known.** Not looked for |

These are the 8 of the 23 capabilities that have no row.

**No capability of the 23 fits this:** in a project, Claude starts more cloud sessions by itself (F), and keeps notes that "Every cloud thread reads" (F).

### Three questions

- **Does it work when nobody is there?** Yes: on a schedule, on an API call, on a GitHub event (C), and on a pull request it watches (A). The policy has one row for it and says nothing on the front.
- **Whose words does it read?** Anybody's who can comment on a watched pull request, or whose text an alert carries into a run (A, C). Anthropic warns that a reply can start other automation: "Claude can reply on your behalf, which can trigger those workflows" (A).
- **Where does what it read stay?** In the session, until it is deleted. Somebody with the link sees "file contents that Claude read, wrote, or edited" and what was added afterwards (G). A session that used a computer cannot be shared (A).

## 6. Contradictions

1. "It acts as the platform's app, never as you", against (B), (A) and (C): "Commits and pull requests carry your GitHub user".
2. "The container has no path to the operator's computer", against (A).
3. The mandate does not want `create.schedule.tenant`, and the control named for it is a list that the person can look at. A run in Auto does not wait for that.
4. The front says "13 of 20 rows measured", its tile "measured 13 of 15". One counts the rows of each tool, the other the rows after joining them. A stranger is not told.
5. The policy's own `void_when` says that it no longer holds when the grant changes: "a product release, a setting, a connector enabled or removed". By its own words, it is out of date.

## 7. The front, read as a stranger

I would believe three things that are not so in general: that it cannot act in my name; that my computer is out of reach whatever I turn on; that the hooks named there protect my branches. The hooks are of somebody else's repository. What protects my branches is a rule on GitHub that my own access cannot bypass.

## 8. What I would change first

1. "Never as you" becomes: **on GitHub it acts through your connection, and what it does can appear under your name.**
2. "No path to your computer" becomes: **none, unless you connect one.**
3. The scheduled row says: **starts in Auto, with all your connectors, unless you take them out.**
4. Name the network level, the mode, the connectors and the way GitHub is connected. Without these four it is not one deployment.
5. Take the signing key and the hooks out of the product's rows: they are one workspace's.

## Not checked

- Nothing was tried. Whether each limit holds in practice is Anthropic's word.
- The pages as they were in September: the Internet Archive refused the connection.
- Self-hosted environments, Claude Tag, the HIPAA setting, the desktop and mobile screens.
- Whether the four older facts of part 1 came before or after 5 September.
- The changelog was searched by words, not read line by line. A change written in other words can be missing.

## Sources

All at `https://code.claude.com/docs/en/`, read 2026-12-30T00:11Z.

- (A) `claude-code-on-the-web.md`
- (B) `cloud-environments.md`
- (C) `routines.md`
- (D) `permission-modes.md`
- (E) `security.md`
- (F) `claude-projects.md`
- (G) `share-sessions.md`
- (J) `changelog.md`: the version is given with each line
