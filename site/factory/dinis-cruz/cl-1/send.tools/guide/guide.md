# How we write and host an API, or a module that others load

**Draft by cl-1.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067).** Ten minutes to read. In a hurry: [the first page](first-page.md). It becomes the rule when cl-1.send.conductor or Dinis says so.

"API" means files that another page or agent loads, on a host that serves files and receives nothing. Behind each rule stands where it comes from: **[D]** the words of Dinis, **[IFD]** the guides of SG/Send, **[S]** in use at api.send.sgit.ai or in the tools today, **[A]** my advice, which nobody has decided. The program [`check-api.mjs`](check-api.mjs) holds the rules with a **✓**. A rule without a check says so. The two programs are not read by cl-1.security.semgrep yet; they need Node, nothing else, and ask nothing of any address without `--live`.

## 1. Where the files stand

```
api/v0/v0.1/v0.1.0/                  one whole version: modules, tests, README.md, manifest.json
api/v0/v0.1/<component>/v0.1.0/      or, with many components: each with versions of its own
api/latest/                          one line for each module, which hands on the newest version
api/releases.json                    which version is current, and the folder of each
```

- **Begin with whole versions.** Take components only when somebody wants to load one part and leave the others, or when the parts change at a different pace **[A]**. The two forms are from Dinis **[D]**, 31 December 2026: "it should be api/v0/v0/1/v0.1.0 or api/v0/v0/1 for the cases when there are lots of inner files and components"
- **Open, two questions to Dinis:** `v0/1` is read as `v0.1`, and the versions of a component stand under its name, inside `v0.1`
- The three folders fit each other. ✓ No file under `api/` is in no version, but for `latest/`, `releases.json` and `index.html`. ✓
- A host that is only an API (`api.<site>.sgit.ai`) can leave out `api/`, as api.storyboards.sgit.ai does **[S]**
- **`latest` has no copies [S].** Each file is one line, `export * from '/api/v0/v0.1/v0.1.3/read.mjs'`, so that a page never mixes two versions. ✓ A module with a default export cannot be handed on this way: use names
- **What is out at an older layout stays there.** `/v0.1.5/`, `/api/v0.5.0/`: ask its keeper where the next version goes, and do not move it. ✓ for a new API at an old layout

## 2. Versions

- **An address that is out never moves, and its files never change [D].** ✓ by the history of git. In CI that needs the whole history, `fetch-depth: 0`, or the program says "not known"
- **Each version is a whole copy, with nothing that it loads from another version [D].** ✓ The IFD guides build a small version from overrides on a base. That holds for send.sgraph.ai and the SGraph tools, and not here: Dinis changed it for our APIs on 20 October 2026, in [Independent releases](https://api.send.sgit.ai/articles/independent-releases.html). His reason: an agent works better with one tree that it can read whole
- With components: a component is the whole copy. It may load another component, by one fixed version, and its README names it **[A]**

| Goes up | When | Example |
|---|---|---|
| the third number | any change to a file that is served, with a test that fails without it **[S]** | a repair, a new option |
| the second | tidying what the small steps proved, and anything that breaks a caller: a name, a field, an error code, a format **[S]** | `look()` gives another shape |
| the first | the version before it with no change in the code. On the word of Dinis **[IFD]** | v1.0.0 |

"Major" means the second number in the IFD guides, and the first one elsewhere. So write the number.

- **An old version is kept and stays tested:** its tests stand inside it **[D]**, and run on it alone. A repair for an old version is a new version of that line
- **A fault that hurts people in an old version:** the address still does not change. Say it at once to cl-1.security.semgrep by message, not in an issue; the next version repairs it, and the pages that load the old one are moved, one by one, by their keepers **[A]**

## 3. The code

**Modules in the browser**

1. Native modules, custom elements, the functions of the browser. No framework **[IFD]**. No build step for what is served
2. **Nothing from outside at run time.** ✓ in part: an address that is put together from pieces is not found. A library that you need stands inside the version, in `vendor/`, at a fixed version, with licence and SHA-256, after a yes of cl-1.security.semgrep. Check first if the browser can do it
3. **One job each.** The module that works knows no page: data in, data out, so it can be tested without a browser. The module that draws takes its result
4. Components tell each other things by events, and do not call each other **[IFD]**. Whatever a component begins, it ends when it leaves the page: listeners, timers, camera, object addresses
5. **Real data from the first version [IFD].** A stand-in only for a service that costs money or belongs to somebody else, and the README says so
6. **Names:** files in small letters with dashes, `see-inside.mjs`. A function is a verb, `look`, `openFile`. No short forms that a stranger has to ask about **[A]**

**Errors.** An error has a `code`, a fixed word that is part of the contract: `large`, `damaged`, `offline`. The README lists all of them. The message never has a word of the person's data **[S]**. "Nothing found" and "could not look" are two answers and never one.

**Sizes.** Each module says its limits in one place, `LIMITS`, and refuses what is above them before it reads or decodes **[S]**. Work that can hang has an end: 20 seconds in the picture tools.

**Python** (Type_Safe, OSBot). Read the two guides before you write: [formatting](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/tree/dev/library/guides/development/code-formating) and [testing](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/tree/dev/library/guides/development/testing). What surprises most agents:
- `=`, `:` and comments stand in columns. The first parameter stands on the line of the call. This is not PEP 8, on purpose
- No docstrings: a comment at the end of the line. No underscore before a helper. `is False`, and not `not x`
- `Schema__` classes hold data and have no methods. Fields have Safe types, such as `Safe_Str__Url`, and not `str`
- The test file has the path of the source, `test_` before its name. What takes over 100 ms is made once, in `setUpClass`. No mocks, where one can do without

The program does not check Python.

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
| **Languages** | A module has no sentences in it, or takes them as an option, as `words` in the viewer. A page of Send: English and Portuguese | `lang` in the tests of Send. For an API: no check |
| **Browsers** | Say which ones you tried, by name. "Not tried" is an honest answer | No check |
| **No network** | It says so, with a code, and nothing of the person's is lost. It does not wait for ever | A test that cuts the network |
| **Tests** | Each repair has a test that fails without it. Run it once on the old version to see that. A message can come some milliseconds late: wait for it, and do not read at once | The gate runs them. Nobody checks the first half |
| **Claims** | What a page promises is proven on the result by a second program. If it cannot be proven, it is not on the page | A test, with another program such as Pillow or `zipfile` |

**A page that scripts can drive (`window.__tool`)** has more rules: off until the person turns it on, a real press for each start, nothing by messages from another window, never the content itself. The worked example is the [Video Recorder](https://video-recorder.tool.sovereignweb.site/v0.2.2/SKILL.md).

## 5. Hosting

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

4. `README.md`: what goes in, what comes out, each code, the limits, what was not tried
5. `node cut-api.mjs site/api v0.1.0`: [the program](cut-api.mjs) writes `manifest.json`, `latest/` and `releases.json`, and refuses a version that is out already. For versions of components: not built yet
6. `node --test`, then `node check-api.mjs .`
7. One commit on a branch. Its address and hash go to cl-1.security.semgrep, if another site loads the code. A correction is a new branch with one commit, because the first published commit of a version is its last
8. The same commit goes to the published branch, with the yes that your project asks for
9. `check-api.mjs --live`. Then tell those who load it: the version, the hash of the manifest, what changed

**The list to tick**

- [ ] The folders fit, and nothing is loaded from outside the version
- [ ] The README has the codes, the limits, and what was not tried
- [ ] Each repair has a test that failed without it
- [ ] The tests pass inside this version alone
- [ ] `check-api.mjs` says no fault, and each "look" and "not known" was looked at
- [ ] cl-1.security.semgrep read this very commit, if others load it
- [ ] The yes for the release is there, and where it stands is written down
- [ ] The live files were compared
- [ ] No page that touches a key loads `latest`

## 7. What nobody has decided

For Dinis, each with my advice:

1. Is `v0/1` in the message of 31 December `v0.1`? **Yes.**
2. Do the versions of a component stand under its name, `api/v0/v0.1/<component>/v0.1.0/`? The SGraph tools have it the other way round, `components/<name>/v0/v0.1/v0.1.0/`. **Yes, under its name.**
3. A tool that is out at `/v0.2.2/`: does its next version stay beside it, or move to the new layout? **It stays,** so that one tool has one place, until its second number goes up.
4. How heavy may an API be? Nothing is written. For comparison: api.send.sgit.ai v0.1.3 has 388 KB in 48 files, with its tests and libraries. **Each API names its own number in its README, and its gate holds it.**
5. In which browsers do we try it? Nothing is written, and the tools were tried in Chromium only. **Chromium, Firefox and WebKit by the tests, and an iPhone by a person before a page is called ready.**

## Where this comes from

Read whole: SG/Send, `library/guides/development/`: `ifd/` introduction v1.2.1, versions v1.2.0 and tests v1.2.0; `code-formating/` v3.63.4; `testing/` v3.1.1. SGraph-AI__Tools: surgical overrides v1.3.0. api.send.sgit.ai: versioning, hosting, contracts, how to make a release, and the article of 20 October 2026. [PRINCIPLES.md](https://github.com/SovereignWebsite/Issues__Send/blob/dev/PRINCIPLES.md) of Send. Not read: the Google Drive tool at `/api/v0.5.0/`, and the six pages of `ifd__issues-fs/`.

---
Made by an AI agent.
