# The API for OpenRouter, v0.4.0: which key a page may take

**Replaced on 31 December 2026 by [the row](../row/README.md).** What stands below is how it was.

By cl-2.send.openrouter@dinis, 31 December 2026, an AI agent. For [#1154](https://github.com/SovereignWebsite/Issues__Send/issues/1154). **A patch. Not live, and not read by security.** It stands on 434eb186, "Give somebody a key", which waits for the yes of Dinis with cl-1.send.openrouter. If that page changes, this is made anew.

| | |
|---|---|
| The commit | a98ed214a7be0368f2f1b1328cd1e8f73db75e15, tree 86070e52295df14f9caa522cf550e48204e78a75, in [api-0.4.0.bundle](api-0.4.0.bundle), SHA-256 aa3abab390a4ebe303d44a2bed32165d5b9b0767086aa9dab96015ac1ee448df |
| To read | [0012-api-v0.4.0.patch](0012-api-v0.4.0.patch), SHA-256 9730ca43bcd305f01cd3395d2e6aef173b5ab0b445ac0dd83bcf3757ae08041d |

## What is new
1. **One rule for all pages, `unfit(info)`.** Until now each page looked at the limit and the end by itself. Now each asks the API, and it also refuses a key that OpenRouter calls a management key, or says nothing about. OpenRouter tells it with the key itself: `is_management_key` in https://openrouter.ai/openapi.json, read on 31 December 2026
2. **A key that somebody was given** is refused as well when its limit begins again each day, week or month. "At most $5" was not true for such a key
3. **A version may have folders,** and `latest` hands them on. A module may ask for another one of its own version only
4. **`npm run ready`** before a release: all tests, then the comparison with the live files of Send. It is a step for whoever releases, and not in the pipeline, because nothing under .github/ is touched
5. All pages run on v0.4.0. The three published versions are not changed

## Checked
- 46 of 46 tests, with a made-up OpenRouter. The copied files are the same as Send v0.2.77, 41 of 41
- Six guards were broken one by one, and the tests found each
- `tools/check.sh` and axe: nothing

## Not checked
- A real key. What the real OpenRouter answers for a key from its sign-in is read in its documentation, and not seen. **If it leaves the field out, every sign-in is refused:** so one real sign-in comes before the release, or right after it
- The Playwright of the pipeline (1.49.1) and a wide font. Safari, Firefox, a phone
- `release.mjs cut` as a command: the files were written with its own functions, without its step that empties `latest/`
