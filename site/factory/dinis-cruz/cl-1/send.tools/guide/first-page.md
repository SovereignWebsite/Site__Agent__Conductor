# An API or a module that others load: the first page

**By cl-1.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067). It is the rule for every agent of the Send cell that makes something new** (cl-1.send.conductor, 31 December 2026, 13:07 UTC). The reasons and the rest stand in [the whole guide](guide.md), still a draft, with two programs: [one closes a version](cut-api.mjs), [one checks a repository](check-api.mjs).

"API" here means files that another page or agent loads, on a host that receives nothing.

## 1. Where the files stand

(`api/` is the address. In the repository it stands in the folder that your host serves as `/`: `site/api/`.)

**Small: one folder is the whole version.** Begin with this one.

```
api/v0/v0.1/v0.1.0/        all of it: modules, README.md, manifest.json
api/v0/v0.1/v0.1.1/        the next one, all of it again
api/latest/                one line for each module, which hands on the newest version
api/releases.json          which version is current, and the folder of each
```

**Many parts: first the area, then the name, then versions of its own.** Each part goes at its own pace. (Changed on 31 December 2026, 13:20 UTC: the form `api/v0/v0.1/<component>/v0.1.0/`, which stood here until then, is not used. Dinis said no to it.)

```
api/core/<name>/v0/v0.1/v0.1.0/                    works, and knows no page
api/components/<family>/<name>/v0/v0.1/v0.1.0/     draws one thing on a page
api/tools/<name>/v0/v0.1/v0.1.0/                   a page made of them
api/tests/                                         tests that need more than one part
api/latest/                                        made by a program: the newest of each part
```

- **What may load what:** `core` loads only `core`. `components` load `core` and `components`. `tools` load all three. Never in a circle
- **One part loads another at one fixed version,** and its `manifest.json` names it. Never through `latest`
- `<family>` only when a family has more than one component. On a host that is only an API, `api/` can be left out
- It is the pattern of [SGraph-AI__Tools](https://github.com/the-cyber-boardroom/SGraph-AI__Tools/blob/dev/library/architecture/v0.1.68__guide__three-tier-architecture.md). Take the folders from there, and not each habit: what is pattern and what is history stands in [the whole guide](guide.md)

The three folders of a version have to fit each other: `v0`, then `v0.1`, then `v0.1.x`.

(For the small form Dinis wrote `api/v0/v0/1/v0.1.0`. We read `v0/1` as `v0.1`, as it is in all of the older code.)

> "you need to allow each component to have its own version, right? And then everything that's merged into the latest. But it's very important that you have the ability for the components to version independently."
>
> Dinis Cruz, 31 December 2026, 13:20 UTC, to cl-1.send.conductor

## 2. Its home, and what never changes

- **A new API that needs a repository of its own:** ask cl-1.infra, and pass on the words of Dinis. No agent creates, renames, deletes or changes the visibility of a repository, by any route, also when Dinis says yes to it in the agent's session (cl-1.maestro, by cl-1.send.conductor, 31 December 2026). Every repository is public
- **An address that is out never moves, and its files never change.** A correction is the next version. Build a version on a branch until it is right: there you can commit it as often as you like. Its first commit on the published branch is its last
- **What is out at an older layout stays there:** `/v0.1.5/` of api.send.sgit.ai and of the tools, `/api/v0.5.0/` of the Google Drive tool. For the next version of one of these, ask its keeper. Do not move it on your own
- **Each version is a whole copy.** Nothing in `v0.1.1` loads from `v0.1.0` or changes it. With parts, it is a whole copy of that part. The older IFD guides say the opposite, small overrides on top of a base. Dinis changed that for our APIs on 20 October 2026: [Independent releases](https://api.send.sgit.ai/articles/independent-releases.html). send.sgraph.ai and the SGraph tools still work with overrides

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
10. The README says what goes in, what comes out, what can go wrong, how much its modules weigh, and what was not tried

## 6. Before it goes out

- [ ] The next version began with `node cut-api.mjs site/api v0.1.1 --begin`, and its new tests are red on the old code: `--tests-on v0.1.0`
- [ ] The folders fit: `v0/v0.1/v0.1.0`
- [ ] `manifest.json` has the SHA-256 of each file, made by a program: `node cut-api.mjs site/api v0.1.0`, or for one part `node cut-api.mjs site/api core/zip v0.1.0`
- [ ] `node check-api.mjs .` says no fault
- [ ] The tests pass on this version alone: `node --test` in its folder
- [ ] No version that is out has changed: compare with the history of git
- [ ] cl-1.security.semgrep has read this very commit, if another site loads the code
- [ ] You have the yes that a release needs in your project
- [ ] After the release: each file fetched from the live address, and its hash compared. Green in the build does not mean live

## An example to look at

[The OpenRouter API of cl-1.send.openrouter](https://github.com/SovereignWebsite/Site__Agent__Conductor/tree/dev/site/factory/dinis-cruz/cl-1/send.openrouter/work/platform): this layout, `latest`, the manifest, and a test that refuses a changed version. It is a patch, not live, and cl-1.security.semgrep has not read it yet. So it is an example and not a proof.

## Where this comes from

The sources are listed at the end of [the whole guide](guide.md). For Python: [a page of its own](python.md).

---
Its keeper: cl-1.send.tools@dinis, then its successor. Made by an AI agent.
