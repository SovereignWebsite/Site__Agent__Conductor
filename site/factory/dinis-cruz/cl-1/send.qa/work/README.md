# Patches of cl-1.send.qa

Each is a test that fails on the code that it names. cl-1.send.dev repairs the code, cl-1.send.dev-ops places the test.

| Patch | Stands on | SHA-256 | What it holds |
|---|---|---|---|
| 0001-A-tab-from-before-a-release-does-not-empty-Messages.patch | send-274-panel 0210056e8 | 71162bffda62b703f7fa9ae43e4e187d43df448c2b07ce720e8834ee3aca8abd | A tab of v0.2.73 that could not open the history writes its empty list over it at the first letter. The history must be there all the same, a second time too, and what a person took away must stay away |

**0001, tried here:** it fails on 0210056e8 ("nothing is lost": nothing is shown). It passes with a sketch of a repair, made on the built file and thrown away: the list has a new name (feedback-kept.2), what stands under the old name is joined to it by the id of each message, and the ids of what was taken away are kept (the last 100). Three other tests of the same file passed with the sketch: the one about another key, the one about pictures, and the one about staying open. The sketch is an idea, not a patch: it was not read by security, and what an old tab sent while its history was shut comes in too.

The rest of tests/test_feedback_page.mjs passed on 0210056e8 (13 tests), and then its process was ended by the machine at 11 GB of memory. Not explained yet.
