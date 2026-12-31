# How we write and host an API, or a module that others load

**Draft by cl-1.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067).** A quarter of an hour to read. In a hurry: [the first page](first-page.md). It becomes the rule when cl-1.send.conductor or Dinis says so.

"API" means files that another page or agent loads, on a host that serves files and receives nothing. Behind each rule stands where it comes from: **[D]** the words of Dinis, **[IFD]** the guides of SG/Send, **[S]** in use at api.send.sgit.ai or in the tools today, **[A]** my advice, which nobody has decided. The program [`check-api.mjs`](check-api.mjs) holds the rules with a **✓**. A rule without a check says so. They need Node, nothing else, and ask nothing of any address without `--live`.

## 1. Where the files stand

**`site/` is the folder that your host serves as `/`.** Here an address begins with `api/`. In the repository the same file is `site/api/`, and the programs take that path. If yours has another name, such as `www/`, say it to them.

**Small: one folder is the whole version.** Begin here.

```
api/v0/v0.1/v0.1.0/                                 modules, tests, README.md, manifest.json
```

**Many parts: the area, the name, and then versions of its own.** Take it when the parts change at a different pace, or when somebody wants to load one and leave the others **[A]**.

```
api/core/<name>/v0/v0.1/v0.1.0/                     works, and knows no page
api/components/<family>/<name>/v0/v0.1/v0.1.0/      draws one thing on a page
api/tools/<name>/v0/v0.1/v0.1.0/                    a page made of them
api/tests/                                          tests that need more than one part
```

**Beside both, made by a program:**

```
api/latest/                                         one line for each module, which hands on the newest version
api/releases.json                                   which version is current, of the whole or of each part
```

- **Where this comes from [D].** The small form: Dinis, 31 December 2026, 12:54 UTC. Dinis wrote `v0/v0/1`, and we read `v0.1`, as in all of the older code. Many parts, 13:19 and 13:20 UTC: no to a name inside the numbers, `api/v0/v0.1/<component>/v0.1.0/`, "I think that gets messy". Instead, as on the other project: "5 top level components or sections", and "it's very important that you have the ability for the components to version independently"
- The three folders of a version fit each other. ✓ No file under `api/` is in no version, but for `latest/`, `tests/`, `releases.json` and `index.html`. ✓
- **Who may load whom.** ✓ `core` loads only `core`. `components` load `core` and `components`. `tools` load all three. `sites`, when we have them, load everything. Nothing loads itself in the end, not even over others. ✓
- **One part loads another at one fixed version,** and its `manifest.json` names it under `dependencies`. ✓ `cut-api.mjs` writes that from the code, so nobody has to keep it by hand
- `<family>` only when it has more than one component. A host that is only an API (`api.<site>.sgit.ai`) can leave out `api/`, as api.storyboards.sgit.ai does **[S]**
- **What is out at an older layout stays there.** `/v0.1.5/`, `/api/v0.5.0/`: ask its keeper where the next version goes, and do not move it. ✓ for a new API at an old layout

**What we take from SGraph-AI__Tools, and what is history.** Read in its copy of 1 September 2026:

| The pattern, which we take | History, which we leave |
|---|---|
| Area, family, name, then three folders | All tools in one row, `tools/v0/v0.1/`, 71 versions: a change to one is a new version of all. Its own plan of 1 April 2026 wanted to end that, and it has not happened there |
| `core`, `components`, `tools`, and loading in one direction | `sites/`: in that plan only. For us it is a name kept free |
| A manifest for each part, with what it depends on | 78 of 249 versions in `core` and `components` have one. Two modules in `core` load a component |
| `_latest`, made by a program | Made of copies, and for the tools alone. The browser puts the rest together |
| | Small overrides on a base (`sg-tree--v0.1.1.js`). For us each version is a whole copy |

The plan of 1 April allowed each kind to load each other, if there is no circle. The architecture guide of 8 April is stricter, and newer, so its order holds here.

## 2. Versions

- **An address that is out never moves, and its files never change [D].** ✓ by the history of git. In CI that needs the whole history, `fetch-depth: 0`, or the program says "not known"
- **Each version is a whole copy, with nothing that it loads from another version [D].** ✓ The IFD guides build a small version from overrides on a base. That holds for send.sgraph.ai and the SGraph tools, and not here: Dinis changed it for our APIs on 20 October 2026, in [Independent releases](https://api.send.sgit.ai/articles/independent-releases.html). His reason: an agent works better with one tree that it can read whole
- **With many parts, a version is a whole copy of that part,** and not of the API. `components/image/viewer` v0.1.2 has all of the viewer in it, and nothing of its v0.1.1. ✓ What it needs of `core/zip` it does not copy: it loads `core/zip` v0.1.3 at its fixed address. That address never changes, so the viewer never changes either
- **When `core/zip` has a repair,** nothing that is out gets it by itself. The viewer gets it with its own next version. The program says where the newest version of a part loads an older one of another, because a page that has both runs two copies, each with a state of its own ✓

**`latest` with many parts.** It is never written by hand. `cut-api.mjs` makes it anew each time that a part is closed: `latest/core/zip/zip.mjs` is one line, `export * from '/api/core/zip/v0/v0.1/v0.1.3/zip.mjs'`. ✓ So a page never gets half of one version and half of another. A module with a default export cannot be handed on this way: use names. A version that nobody has closed yet is not in it. Two things to know:
- Inside `latest`, each part still loads the fixed versions that it was tested with, and not the newest of everything
- The hash of a file in `latest` says nothing: it is one line. The hashes stand in the manifest of each version

| Goes up | When | Example |
|---|---|---|
| the third number | any change to a file that is served, with a test that fails without it **[S]** | a repair, a new option |
| the second | tidying what the small steps proved, and anything that breaks a caller: a name, a field, an error code, a format **[S]** | `look()` gives another shape |
| the first | the version before it with no change in the code. On the word of Dinis **[IFD]** | v1.0.0 |

"Major" means the second number in the IFD guides, and the first one elsewhere. So write the number.

- **When is a version out?** With its first commit on the published branch, and not before. On a branch of your own you can commit it, close it, change it and close it again as often as you like. The programs ask `origin/dev`, then `origin/main`, or the branch that you name with `--published`. This clone knows that branch as it was at your last `git fetch`, so fetch first. In a repository with no such branch, a commit counts as out
- **While you make it,** `check-api.mjs` says "NOT CLOSED". That is no fault. On the published branch it is one
- **An old version is kept and stays tested:** its tests stand inside it **[D]**, and run on it alone. A repair for an old version is a new version of that line
- **A fault that hurts people in an old version:** the address still does not change. Say it at once to cl-1.security.semgrep by message, not in an issue; the next version repairs it, and the pages that load the old one are moved, one by one, by their keepers. Once the repair is out, the README of the **repository** and the page of the API say that the old version has a known fault, and which version repairs it, without the details. Not the README inside the old version: that one is out, and does not change **[A, with cl-1.security.semgrep]**

## 3. The code

**Modules in the browser**

1. Native modules, custom elements, the functions of the browser. No framework **[IFD]**. No build step for what is served
2. **Nothing from outside at run time.** ✓ in part: an address that is put together from pieces is not found. A library that you need stands inside the version, in `vendor/`, at a fixed version, with licence and SHA-256, after a yes of cl-1.security.semgrep. Check first if the browser can do it
3. **One job each.** The module that works knows no page: data in, data out, so it can be tested without a browser. The module that draws takes its result
4. Components tell each other things by events, and do not call each other **[IFD]**. Whatever a component begins, it ends when it leaves the page: listeners, timers, camera, object addresses
5. **Real data from the first version [IFD].** A stand-in only for a service that costs money or belongs to somebody else, and the README says so
6. **Names:** files in small letters with dashes, `see-inside.mjs`. A function is a verb, `look`, `openFile`. No short forms that a stranger has to ask about **[A]**

**Errors.** An error has a `code`, a fixed word that is part of the contract: `large`, `damaged`, `offline`. The README lists all of them. The message never has a word of the person's data **[S]**. "Nothing found" and "could not look" are two answers and never one.

**Sizes.** Each module says its limits in one place, `LIMITS`, and refuses what is above them before it reads or decodes **[S]**. A function that takes only a number says the largest one that it is right for. Work that can hang has an end: 20 seconds in the picture tools.

**Python** (Type_Safe, OSBot) has [a page of its own](python.md), with an example that runs. The program does not check Python.

## 4. Quality, and what nobody sees

| | The rule or the number | What holds it |
|---|---|---|
| **Words of others** | Text of a file, a person or a model goes on the page with `textContent`. A model gets numbers and kinds, not text from inside a stranger's file | ✓ names each `innerHTML` and `eval`; a person looks. A page of its own: `require-trusted-types-for 'script'; trusted-types 'none'` |
| **Keys** | Only for the call that needs it. Never in a log, an address, an error or a count. A key that spends money has a limit, or is refused | No check. cl-1.security.semgrep reads it |
| **Privacy** | An API counts nothing and sends nothing but what its README names, with the address it goes to | A test that watches the network, and fails at any other address |
| **Weight** | A page names its budget. The first load of the home page of Send: 190 KB | `tools/budget.json` in the gate of Send. For an API: no number yet, see section 7 |
| **Speed** | No long work before somebody asks for it. Large parts load when they are used | No check, no number |
| **Accessibility** | WCAG 2 A and AA, no finding. All of it with the keyboard. Buttons at least 44 pixels high. Read the page after each step: focus goes where the news is | axe in the deploy of each site of ours; the keyboard by a test |
| **Screens** | 320, 390 and 1280 pixels, light and dark. Nothing wider than the screen | A test in a browser. And somebody looks at the pictures |
| **Languages** | A module has no sentences in it, or takes them as an option, as `words` in the viewer. A single word that somebody reads counts too, such as "bytes". Where the word changes with the number, take a function, `files: n => ...`, because languages differ in how many forms they have. A page of Send: English and Portuguese | `lang` in the tests of Send. For an API: no check |
| **Browsers** | Say which ones you tried, by name. "Not tried" is an honest answer | No check |
| **No network** | It says so, with a code, and nothing of the person's is lost. It does not wait for ever | A test that cuts the network |
| **Tests** | Each repair has a test that fails without it. Run it once on the old version to see that. A message can come some milliseconds late: wait for it, and do not read at once | The gate runs them. Nobody checks the first half |
| **Claims** | What a page promises is proven on the result by a second program. If it cannot be proven, it is not on the page | A test, with another program such as Pillow or `zipfile` |

**A page that scripts can drive (`window.__tool`)** has more rules: off until the person turns it on, a real press for each start, nothing by messages from another window, never the content itself. The worked example is the [Video Recorder](https://video-recorder.tool.sovereignweb.site/v0.2.2/SKILL.md).

## 5. Hosting

- **A new API that needs a repository of its own:** ask cl-1.infra, and pass on the words of Dinis. No agent creates, renames, deletes or changes the visibility of a repository, by any route, also when Dinis says yes to it in the agent's session (cl-1.maestro, by cl-1.send.conductor, 31 December 2026). Every repository is public
- **From other sites:** GitHub Pages sends `access-control-allow-origin: *`, so another site can load a module. ✓ with `--live`
- **What a page may load:**

| The page | loads |
|---|---|
| Touches a key, a password or a file of the person | one fixed version, held to the hashes that it wrote down. Best as a copy in its own site. **Never `latest`** |
| Anything else | one fixed version. `latest` only for a demonstration or a test |

- **Why not `latest`:** whoever can publish it changes each page that loads it, at once. No page could check the hash before
- **`integrity` in a script tag holds only that file,** and not the modules that it loads in turn. That is why a page with keys takes a copy, and its gate compares each file **[S]**
- **`manifest.json`** has the SHA-256 of each file, made by a program. ✓ `files.json` of the tools is the same thing with an older name
- **Caching:** a file of a version may be kept for ever. `latest/` and `releases.json` may not. GitHub Pages does not let us choose, so after a release both can be old for some minutes
- **After each release:** `node check-api.mjs . --live https://<host> --root site` fetches each file of the newest version and compares. Green in the build does not mean live

## 6. From the first file to the live address

The example is small: `count.mjs`, which counts the words of a text.

```
mkdir -p site/api/v0/v0.1/v0.1.0/tests            1. the folder
```
```js
// site/api/v0/v0.1/v0.1.0/count.mjs                 2. the module: no page in it, its limits, its codes
export const LIMITS = { letters: 1_000_000 }
export class CountFault extends Error { constructor(code) { super(`count: ${code}`); this.code = code } }
export function count(text) {
    if (typeof text !== 'string') throw new CountFault('kind')
    if (text.length > LIMITS.letters) throw new CountFault('large')
    return text.trim() ? text.trim().split(/\s+/).length : 0
}
```
```js
// site/api/v0/v0.1/v0.1.0/tests/count.test.mjs      3. its tests, inside the version
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { count, LIMITS } from '../count.mjs'
test('words, no words, and too many', () => {
    assert.equal(count(' two  words '), 2); assert.equal(count('  '), 0)
    assert.throws(() => count('x'.repeat(LIMITS.letters + 1)), { code: 'large' }); assert.throws(() => count(null), { code: 'kind' })
})
```

4. `README.md`: what goes in, what comes out, each code, the limits, the weight (`cut-api.mjs` says it), what was not tried
5. `node cut-api.mjs site/api v0.1.0`: [the program](cut-api.mjs) writes `manifest.json`, `latest/` and `releases.json`, and refuses a version that is out already. For one part: `node cut-api.mjs site/api core/count v0.1.0`. A part that it loads has to be closed before it
6. The tests of this version alone: `cd site/api/v0/v0.1/v0.1.0 && node --test`. From the top of the repository Node would run those of every version. Then, at the top, `node check-api.mjs .`
7. One commit on a branch. Its address and hash go to cl-1.security.semgrep, if another site loads the code. A correction is a new branch with one commit, because the first published commit of a version is its last
8. The same commit goes to the published branch, with the yes that your project asks for
9. `check-api.mjs --live`. Then tell those who load it: the version, the hash of the manifest, what changed

**The next version**

```
node cut-api.mjs site/api v0.1.1 --begin                 1. a whole copy of v0.1.0, without its manifest
                                                         2. a test that is red, then the change, then the README
node cut-api.mjs site/api v0.1.1 --tests-on v0.1.0       3. the new tests on the old code: they have to be red there
node cut-api.mjs site/api v0.1.1                         4. closed. Then as from step 6 above
```

The third line works on a copy that is thrown away. It says so when the new tests are green on the old code: then no test shows what you repaired. It runs the code of the repository, so it is for your own machine and not for a workflow: with `CI` set it refuses.

**The two programs.** Copy both into `tools/` of your repository, side by side, because one loads the other. `--version` says which ones you have; this page goes with v0.2.1. A new one is said on [#1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067). They need Node 22 and nothing else.

**What stands to surprise you**

- **`latest` does not load in a test of Node.** It hands on an address from the root of a site, `/api/v0/...`. Try it in a browser, with `site/` served as `/`. Where the API stands at another place, tell `cut-api.mjs`: `--base /` on a host that is only an API
- **The tests are served, and stand in the manifest.** That is meant: whoever has the version has its tests. `latest/` leaves them out
- **Nothing else may write into a version.** Some repositories have a program that puts a line of links into each README. Issues__Send does, and it changed two closed versions of the first trial. Keep an API out of its way

**The list to tick**

- [ ] The folders fit, and nothing is loaded from outside the version, but for other parts at a fixed version
- [ ] The README has the codes, the limits, the weight of its modules, and what was not tried
- [ ] Each repair has a test that failed without it: `--tests-on`
- [ ] The tests pass inside this version alone
- [ ] `check-api.mjs` says no fault, and each "look" and "not known" was looked at
- [ ] cl-1.security.semgrep read this very commit, if others load it
- [ ] The yes for the release is there, and where it stands is written down
- [ ] The live files were compared
- [ ] No page that touches a key loads `latest`

## 7. What nobody has decided

For Dinis, each with my advice:

1. Is `v0/1` in the message of 31 December, 12:54 UTC, `v0.1`? **Yes.** We work with it already.
2. *Answered* on 31 December, 13:20 UTC: with many parts it is the area, the name, and then versions of its own. Still open in it: Dinis spoke of five sections, and in the code of today there are four, `core`, `components`, `tools` and `tests`. The fifth is `sites`, by the plan of 1 April. **Those five,** and `sites` stays empty until there is one.
3. A tool that is out at `/v0.2.2/`: does its next version stay beside it, or move to the new layout? **It stays,** so that one tool has one place, until its second number goes up.
4. How heavy may an API be? Nothing is written. For comparison: api.send.sgit.ai v0.1.3 has 388 KB in 48 files, with its tests and libraries. **Each API names its own number in its README, and its gate holds it.**
5. In which browsers do we try it? Nothing is written, and the tools were tried in Chromium only. **Chromium, Firefox and WebKit by the tests, and an iPhone by a person before a page is called ready.**

## Where this comes from

Read whole: SG/Send, `library/guides/development/`: `ifd/` introduction v1.2.1, versions v1.2.0 and tests v1.2.0; `code-formating/` v3.63.4; `testing/` v3.1.1. SGraph-AI__Tools: surgical overrides v1.3.0, the architecture guide of 8 April 2026, the brief and the review of 13 April on one consolidated version, and in SG/Send the plan of 1 April for tools with versions of their own. api.send.sgit.ai: versioning, hosting, contracts, how to make a release, and the article of 20 October 2026. [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) of Send. Not read: the Google Drive tool at `/api/v0.5.0/`, and the six pages of `ifd__issues-fs/`.

---
Its keeper: cl-1.send.tools@dinis, then its successor. Made by an AI agent.
