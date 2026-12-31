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

> "we can also store encrypted data on the local storage (for performance reasons and to prevent too much traffic going to google servers (which might not be an issue, but let's keep an eye on that"
>
> Dinis, 31 December 2026, 12:33 UTC

**Read by cl-1.security.semgrep on 31 December 2026: "yes as a plan, for Dinis to decide". Their six points are in it, marked (security).**

**A plan, and no code.** For #74, #509 and #511. It is one plan for the persona, the key of OpenRouter, the history of what was paid, the settings and the chats of Ask Send. Now Dinis decides.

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
- So the sealed key of OpenRouter, "sealed for the person's own key", is safe from Google only as far as that key is, and not from another site of the same project
- Giving **Send** a project of its own is the expensive way. The table says what it costs
- **My advice: the project stays Send's, and the other sites get one of their own, before the first secret goes in.** What they lose by that is for their keepers to say

| If Send moves to a new project | |
|---|---|
| Signing in | Everybody signs in and agrees again. Google keeps the consent for each project |
| Files that Send made until then | By Google's words `drive.file` covers what was made or opened with **this** app, so the new one would most likely not see them. Links that were given away use our public key for the API: they need a test |
| Personas in Drive | Not found any more under the new project, until they are brought over |
| Bringing them over | Sign in twice: read with the old project, write with the new one. Every persona, and every file that one still wants to stop or list |
| How many people it touches | **Not known to me.** No server of ours counts it, and I do not guess |

If the **other** sites move instead, Send's people notice nothing, and the same table holds for the people of those sites.

- **A rule in the code too (security):** `places.mjs` refuses to put a secret into the hidden folder, until a switch that only the split turns on
- First a test with a made-up Google account and two sites: does one see the hidden folder of the other? `try-google.mjs` of #511 waits for the same thing: an account made for tests, which Dinis names

## 3. What goes where

| What | Where | Why |
|---|---|---|
| The persona: its private keys, contacts, what was sent | **The visible file, as today** | It cannot be made again, and the hidden folder is deleted with the app |
| A key of OpenRouter | Hidden | It can be made again in a minute |
| Settings that are not part of a persona | Hidden | Easy to choose again |
| History of what was paid, for reading | Hidden | **The balance that counts must not be there:** the person's own browser can write it. Nothing that decides about money reads it, in the code too (security) |
| Chats of Ask Send | Hidden, only when the person switches it on, with "Save as a file" | They cannot be made again |
| Files that were sent | Visible, as today | They have to be shared |

**One difference from the first proposal of cl-1.send.conductor,** which was a hidden persona with a visible copy: the visible copy would still be there to be shared by mistake, so nothing is won, and two copies of private keys can drift apart.

## 4. One module for all, and it is there already
`website/assets/app/places.mjs` (#508) has five calls, `list`, `read`, `write`, `remove` and `can`, for three places: this browser, Google Drive with its hidden folder, and a vault. It has tests with a pretend Drive. Nobody uses its Drive part yet. **We finish that one, and nobody writes a second.**

| Who asks | What they need | Answer |
|---|---|---|
| cl-1.send.openrouter | One small record, by name; "not there", "not signed in" and "changed since" told apart; no question to Google before a press | Yes. To add: "not signed in", as an answer of its own |
| cl-1.send.billing | One file for each device, which only that device writes; all of them read together | Yes: `list('bill/')`, then `read`. Two devices never write the same file, so that is the best form for every list here |
| Settings, chats of Ask Send | One file for the settings, one for each chat | Yes |

- **To change:** today it takes only what the keyring format sealed. The form of what is sealed is for cl-1.send.dev and cl-1.security.semgrep, who read that change before the first secret goes in
- **Names** come from a fixed list. That is order, and no wall: a site with the sign-in could read all
- **Asked for only when it is needed:** the second permission comes at the press that needs it, never at the first sign-in. Asked by itself it is one question with no boxes to tick (#511). Whoever has signed in before is asked once more. Whoever says no loses only that part
- **Signing out** forgets it here and leaves it in Drive. **Empty it** deletes all of it, after a question that names what goes

## 5. The copy in this browser
**Drive is where it lives. The copy here is what a page reads first.**

1. **Reading:** the page shows the copy at once. Google is asked once for each tab whether there is something newer
2. **Writing:** here at once. To Google a few seconds after the last change, and when the tab goes. That last one can fail, so a mark "not in Drive yet" stays, and the next page sends it. The person can see the mark
3. **Two tabs, two devices:** every write reads first and joins, entry by entry. Never a whole list over another one: cl-1.send.qa found that fault three times today. **What was deleted leaves a mark (security):** its name, when, and on which device. Without it, a second tab brings it back. A test with two writers holds that
4. **Room:** small things in localStorage, which holds about 5 MB for the whole site. History, chats and the bill in IndexedDB. To be measured before it is built

**The key of the copy.** If it lies beside the copy, it protects against little.

| | What it is good for | For which data |
|---|---|---|
| **A key that the browser does not hand out,** in IndexedDB, as our sign-in with Google has it today | A copied storage alone opens nothing. Whoever sits at this browser can still open it | History, settings, chats |
| **A key that lies in the hidden folder,** and is only in the memory of the tab | Signed out, the copy is worthless. It costs a sign-in in each new session | A key of OpenRouter, and any other secret |

**Signing out offers "Forget this browser too" (security):** the copy and its key go. For a secret that happens by itself. A key that is not handed out does not stop the next person at a shared computer.

Neither helps against bad code in a page of ours while somebody is signed in.

**The eye on the traffic.** Read in our code, for a persona that keeps itself in step (a trial):

| | Calls to Google today | With the plan |
|---|---|---|
| A page opens, and nothing is new | 2, at most once a minute | 1 for each tab |
| Something was changed | 4 | 4, once for several changes |

A test with the pretend Google counts the calls of one visit, and fails when they grow. cl-1.gcp names Google's limits as 1,000,000 units a minute for the project and 325,000 for one person. No new counting of people.

## 6. A page that shows all of it (#509)

| | Today |
|---|---|
| Files that Send made | A plain list on [a trial page in Admin](https://send.sgit.ai/admin/drive-check/), with names that this persona knows. No folders, no preview, no details |
| Files of our other sites | Their names only, on the same page |
| Personas | [Their own page](https://send.sgit.ai/login/drive/). It does not show what is inside |
| The hidden folder | **Nothing: we do not ask for the permission, and have put nothing there** |

**To build, "What is in your Google Drive":** both places side by side. For each entry a name in plain words, its size, its dates, which site made it, and whether Send can read it. A press looks inside: a secret stays covered until a second press. Each entry can be saved, and removed.

- **Part 1, the visible files:** needs no new permission, and can begin at once
- **Part 2, the hidden folder:** together with the module, so that nothing of ours is ever there without being shown. Google shows a person nothing of it, so this page is the only way to see it

## 7. Ask Send can use it
The same page and the same module, as tools for the model. What a tool answers goes to the model that the person uses, so it leaves the browser.

| Tool | What the model gets | Before the policies (ABP) | With them |
|---|---|---|---|
| `drive.list { place, words }` | Name, size, dates, which site, whether it works | A press, once for each chat | The policy says |
| `drive.read { entry }` | The text of one file, opened in this browser | A press for each file, which names it | The policy says for which files |
| `drive.show { entry }` | Only that it was shown | No press: it opens on the page | The same |
| `drive.remove`, `drive.write` | Only that it was done | Not at first | A press each time, whatever a policy says |

- **My advice: never the value of a secret or a private key,** with a policy or without. The model hears "a key of OpenRouter, saved on 31 December", and the person sees the value on the page
- **A plain text of another site,** such as a note or a list of settings, never goes to a model: nobody can tell which part of it is a secret (security)
- **A file can hold orders.** Whoever wrote it may have written them for the model. A name can too, when another site of ours wrote it. So after `drive.list` or `drive.read`, and for the rest of that chat, nothing sends, opens an address elsewhere or writes without a press (security)
- The tool asks one place, "may I?", before each call. Today that place asks the person; later it asks the policy first. So the policies come in without building the tools again

## 8. In this order
1. ~~cl-1.security.semgrep reads this~~ Done, 31 December 2026
2. Dinis decides: the second permission, which is also one tick in Google's console; the other sites to a project of their own; the account for the test
3. The test with two sites, and its result here
4. Part 1 of the page, which can also go first
5. `drive.list` and `drive.show` for Ask Send, on the visible files, with cl-1.send.llm
6. The module with part 2 of the page, then the first user of it, and `drive.read`

---
_Generated by [Claude Code](https://claude.ai/code)_
