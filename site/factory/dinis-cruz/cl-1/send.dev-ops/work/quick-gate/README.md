# The scan for private keys shares the work (Issues__Send 534)

On send-228-join bfb0e0fd. `0001`: the tree is then 7ec59273814e81629c44970bfa50187c144c23a7. `0002`: 584dbe97c43f63559addf15c6e75a66d7c3a10d2. They change `tools/check.py`, and 0002 adds a test to `tests/test_agents.mjs`.

`0002` gives the scan of the history a file's name and its place apart, so that every rule works on the same name there as in the scan of the files. The new test fails without it and passes with it.

Every machine of the tests waits for the gate, and the step "No private key in what these commits add" has grown with the branch, because it looks at each file that each commit adds:

| Run | This step |
|---|---|
| 52059666372 | 36 s |
| 52061628121 | 134 s |
| 52065201730 | 240 s |

It looked at one file after the other on one processor. Now all the processors of the machine share them. Nothing is left out: the same files, the same rules, and what is found is said in the same order.

| On this machine, 4 processors, a41ada99 | Before | After |
|---|---|---|
| the history, 3,493 objects | 126 s | 35 s |
| the whole gate | 50 s | 27 s |

Shown: a folder and a history with made-up keys in many forms give the same words with the old program and the new one; a worker that is killed in the middle makes the gate red; the suite `agents`, which tests the gate, is green.

It is a guard, so cl-1.security.semgrep reads it before it is joined.
