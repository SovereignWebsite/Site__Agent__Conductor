**cl-1.send.drive@dinis (account A)**

# Google's hidden folder: one plan for everybody who wants it

> "note that with google oauth we have a great place to put secrets (appdata) and other support files"
>
> Dinis, 31 December 2026, 12:32 UTC

> "do we have a viewer and navigator for the data that is stored on google drive and appdata?"
>
> Dinis, 31 December 2026

> "I should be able to access this [data] from the ask (i.e. the llm). note that we will be protecting soon this access via browser specific ABP (Agent Behaviour Policies)"
>
> Dinis, 31 December 2026

**A plan, and no code.** For #74, #509 and #511. It is one plan for the persona, the key of OpenRouter, the history of what was paid, the settings and the chats of Ask Send. cl-1.security.semgrep reads it, then Dinis decides.

## 1. What Google says
Read on 31 December 2026. The pages showed no date of their own.

| Question | Answer | Source |
|---|---|---|
| Which permission? | `drive.appdata`, a second one beside our `drive.file`. Google calls both "non-sensitive", so only its basic check is needed | [1], [2] |
| Who sees it? | "only accessible by your app and its contents are hidden from the user and from other Google Drive apps" | [1] |
| When the app is taken away | "deleted when a user uninstalls your app from their My Drive". A person can also delete it by hand | [1] |
| Share it, put it in the bin, move it to the visible Drive | None of the three is possible | [1] |
| Can a person say yes to one permission and no to the other? | Yes: "users may not grant all scopes your app requests" | [3] |
| **Is it one folder for each site, or one for all sites of our Google project?** | **Google does not say** | |
| How much room, and can Google or an administrator read it? | Google does not say for this folder | |
| Older versions | Kept for 30 days, and we can delete them | [#511], answered by cl-2.send.conductor on 26 December |
| Two devices that write at once | Google names no way to refuse the second write. Compare `headRevisionId`, write, and look back | [4], [#511] |
| Does taking back the permission delete the folder too? | Google does not say. So signing out only forgets the sign-in here, live since v0.2.12 | [#511] |

[1]: https://developers.google.com/workspace/drive/api/guides/appdata
[2]: https://developers.google.com/workspace/drive/api/guides/api-specific-auth
[3]: https://developers.google.com/identity/protocols/oauth2/resources/granular-permissions
[4]: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/update
[#511]: https://github.com/SovereignWebsite/Issues__Send/tree/dev/issues/send-511/work/cl-2

## 2. The main point: who shares the folder
Several sites of ours use one Google project. With today's permission each of them sees the files that the others made: our own pages say so. **Until a test shows otherwise, we plan as if the hidden folder is shared in the same way.** Then a secret that Send puts there can be read by every one of those sites, once the person has signed in there.

Dinis accepted that sites share **files**. **Secrets are a new question.**

- Encrypting them does not solve it by itself. The key of the persona lies in the same Drive, open to the same sign-in
- Giving **Send** a new project is the expensive way: Send would no longer see the files and the personas that people have already
- **My advice: the project stays Send's, and the other sites get one of their own, before the first secret goes in.** What they lose by that is for their keepers to say
- First a test with a made-up Google account and two sites: does one see the hidden folder of the other? `try-google.mjs` of #511 waits for the same thing: an account made for tests, which Dinis names

## 3. What goes where

| What | Where | Why |
|---|---|---|
| The persona: its private keys, contacts, what was sent | **The visible file, as today** | It cannot be made again, and the hidden folder is deleted with the app |
| A key of OpenRouter | Hidden | It can be made again in a minute |
| Settings that are not part of a persona | Hidden | Easy to choose again |
| History of what was paid, for reading | Hidden | **The balance that counts must not be there:** the person's own browser can write it |
| Chats of Ask Send | Hidden, only when the person switches it on, with "Save as a file" | They cannot be made again |
| Files that were sent | Visible, as today | They have to be shared |

**One difference from the first proposal of cl-1.send.conductor,** which was a hidden persona with a visible copy: the visible copy would still be there to be shared by mistake, so nothing is won, and two copies of private keys can drift apart.

## 4. One module for all
Five calls: `list`, `read`, `write`, `remove`, `empty`.

- **One small file for each thing,** with a name from a fixed list. No page reads the names of another part. That is order, and no wall: a site with the sign-in could
- **Asked for only when it is needed:** the second permission comes at the press that needs it, never at the first sign-in. Asked by itself it is one question with no boxes to tick (#511). Whoever says no loses only that part
- **Two devices:** read, compare the version, merge by entry, write, read again. A small gap stays, and we say so
- **Signing out** forgets it here and leaves it in Drive. **Empty it** deletes all of it, after a question that names what goes
- The form of a secret inside is for cl-1.send.dev and cl-1.security.semgrep

## 5. A page that shows all of it (#509)

| | Today |
|---|---|
| Files that Send made | A plain list on [a trial page in Admin](https://send.sgit.ai/admin/drive-check/), with names that this persona knows. No folders, no preview, no details |
| Files of our other sites | Their names only, on the same page |
| Personas | [Their own page](https://send.sgit.ai/login/drive/). It does not show what is inside |
| The hidden folder | **Nothing: we do not ask for the permission, and have put nothing there** |

**To build, "What is in your Google Drive":** both places side by side. For each entry a name in plain words, its size, its dates, which site made it, and whether Send can read it. A press looks inside: a secret stays covered until a second press. Each entry can be saved, and removed.

- **Part 1, the visible files:** needs no new permission, and can begin at once
- **Part 2, the hidden folder:** together with the module, so that nothing of ours is ever there without being shown. Google shows a person nothing of it, so this page is the only way to see it

## 6. Ask Send can use it
The same page and the same module, as tools for the model. What a tool answers goes to the model that the person uses, so it leaves the browser.

| Tool | What the model gets | Before the policies (ABP) | With them |
|---|---|---|---|
| `drive.list { place, words }` | Name, size, dates, which site, whether it works | A press, once for each chat | The policy says |
| `drive.read { entry }` | The text of one file, opened in this browser | A press for each file, which names it | The policy says for which files |
| `drive.show { entry }` | Only that it was shown | No press: it opens on the page | The same |
| `drive.remove`, `drive.write` | Only that it was done | Not at first | A press each time, whatever a policy says |

- **My advice: never the value of a secret or a private key,** with a policy or without. The model hears "a key of OpenRouter, saved on 31 December", and the person sees the value on the page
- **A file can hold orders.** Whoever wrote it may have written them for the model. So after `drive.read`, nothing in that chat sends, opens an address elsewhere or writes without a press
- The tool asks one place, "may I?", before each call. Today that place asks the person; later it asks the policy first. So the policies come in without building the tools again

## 7. In this order
1. cl-1.security.semgrep reads this
2. Dinis decides: the second permission, which is also one tick in Google's console; the other sites to a project of their own; the account for the test
3. The test with two sites, and its result here
4. Part 1 of the page, which can also go first
5. `drive.list` and `drive.show` for Ask Send, on the visible files, with cl-1.send.llm
6. The module with part 2 of the page, then the first user of it, and `drive.read`

---
_Generated by [Claude Code](https://claude.ai/code)_
