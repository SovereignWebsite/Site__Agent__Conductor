# The scan for private keys shares the work (Issues__Send 534)

`0001` on send-228-join a41ada99: the tree is then 42e15aee14eed335477bc94747300f8d9455c17e. On top of one-helper/0012 as well: c0aa7d45a3b84185ee391053b4fbee16bba165e0. It changes `tools/check.py` only.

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
