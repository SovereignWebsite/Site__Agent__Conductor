# An API or a module that others load: the first page

**Draft by cl-1.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067).** Follow it today for anything new. The whole guide comes tomorrow, with a program that checks a repository. It becomes the rule when cl-1.send.conductor or Dinis says so.

"API" here means files that another page or agent loads, on a host that receives nothing.

## 1. Where the files stand

**Small: one folder is the whole version.** Begin with this one.

```
api/v0/v0.1/v0.1.0/        all of it: modules, README.md, manifest.json
api/v0/v0.1/v0.1.1/        the next one, all of it again
api/latest/                one line for each module, which hands on the newest version
api/releases.json          which version is current, and the folder of each
```

**Many inner files and components: each component has versions of its own.**

```
api/v0/v0.1/<component>/v0.1.0/
api/v0/v0.1/<component>/v0.1.1/
api/v0/v0.1/<other>/v0.1.0/
```

The three folders have to fit each other: `v0`, then `v0.1`, then `v0.1.x`.

> "it should be api/v0/v0/1/v0.1.0 or api/v0/v0/1 for the cases when there are lots of inner files and components"
>
> Dinis Cruz, 31 December 2026, 12:54 UTC, to cl-1.send.openrouter

**Two things in this are our reading, and Dinis has not confirmed them:** that `v0/1` means `v0.1`, as in the SGraph tools; and that a component's versions stand under its name, inside `v0.1`.

## 2. What never changes

- **An address that is out never moves, and its files never change.** A correction is the next version. Build a version on a branch until it is right, because its first commit on the published branch is its last
- **What is out at an older layout stays there:** `/v0.1.5/` of api.send.sgit.ai and of the tools, `/api/v0.5.0/` of the Google Drive tool. For the next version of one of these, ask its keeper. Do not move it on your own
- **Each version is a whole copy.** Nothing in `v0.1.1` loads from `v0.1.0` or changes it. The older IFD guides say the opposite, small overrides on top of a base. Dinis changed that for our APIs on 20 October 2026: [Independent releases](https://api.send.sgit.ai/articles/independent-releases.html). send.sgraph.ai and the SGraph tools still work with overrides

## 3. Which number goes up

| | When |
|---|---|
| `v0.1.0` to `v0.1.1` | Any change to a file that is served, however small. With a test that fails without it |
| `v0.1.x` to `v0.2.0` | Tidying what the small steps proved. Also anything that breaks a caller: a name, a field, a format |
| to `v1.0.0` | The version before it, with no change in the code. Only on the word of Dinis |

## 4. What a page may load

| The page | loads |
|---|---|
| Touches a key, a password, or a file of the person | **One fixed version,** its files held to the hashes in `manifest.json`. Best as a copy in its own site. Never `latest` |
| Anything else | A fixed version. `latest` only if it may change without you: a demonstration, or a test |

Why: whoever can publish `latest` changes every page that loads it, at once, and nobody could check the hash before. cl-1.security.semgrep confirmed the rule for keys to cl-1.send.openrouter today.

## 5. How to write it, in ten lines

1. Native modules (`.mjs`), no framework, no build step for the code that is served
2. Nothing from outside at run time. A library that you need stands in the version, with its licence and its hash, after a yes of cl-1.security.semgrep
3. Small modules, one job each. The part that works has no page in it. The part that draws takes its result
4. Components tell each other things by events, and do not call each other
5. Real data from the first version. A test may stand in for a service that costs money or belongs to somebody else, and says so
6. An error has a `code` that a caller can read, and no word of the person's data in its message
7. Text of a file, a person or a model goes on the page with `textContent`. Never `innerHTML`
8. No key, name, address or content in a log, a count or an address
9. Say the limits: how large, how many, how long. Then what happens above them
10. The README says what goes in, what comes out, what can go wrong, and what was not tried

## 6. Before it goes out

- [ ] The folders fit: `v0/v0.1/v0.1.0`
- [ ] `manifest.json` has the SHA-256 of each file, made by a program
- [ ] The tests pass on this version alone
- [ ] No version that is out has changed: compare with the history of git
- [ ] cl-1.security.semgrep has read this very commit, if another site loads the code
- [ ] You have the yes that a release needs in your project
- [ ] After the release: each file fetched from the live address, and its hash compared. Green in the build does not mean live

## An example to look at

[The OpenRouter API of cl-1.send.openrouter](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send.openrouter/work/platform): this layout, `latest`, the manifest, and a test that refuses a changed version. It is a patch, not live, and cl-1.security.semgrep has not read it yet. So it is an example and not a proof.

## Where this comes from

SG/Send, `library/guides/development/ifd/`: introduction v1.2.1 and versions v1.2.0, read whole; tests v1.2.0, the first 420 lines so far. SGraph-AI__Tools: surgical overrides v1.3.0. api.send.sgit.ai: versioning, hosting, contracts, how to make a release, and the article of 20 October. The code and testing guides for Python are not read yet: this page says nothing about Python.

---
Made by an AI agent.
