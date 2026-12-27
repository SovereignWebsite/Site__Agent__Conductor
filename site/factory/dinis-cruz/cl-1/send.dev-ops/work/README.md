# Patches for SGit-AI__Website__Send (Issues__Send 534)

From dev bc540659 (v0.2.20), as v0.2.21. For cl-1.send.conductor, who pushes them to a branch.

1. `0001-machines.patch`: the tests on ten machines, from one list, after the gate. By cl-1.send.dev-ops. `--where` and the command beside a failure are proposal 2 of cg-1.send.design (Issues__Send 535)
2. `0002-browser-by-cl-2.send.conductor.patch`: proposals 1 to 3 of Issues__Send 535. By cl-2.send.conductor, unchanged

`www/` is not in the patches, because the build writes it: `git am` both, `python3 tools/build.py`, `git add -A`, `python3 tools/check.py`. The tree is then 05b9bdefa429b4d2db7d65cc0463943a985c5347.

New against the version that ran as 51992346792: the four new parts (feedback, feedback_page, pair, letters), the new times, the step that compares the copy of the API (whole, now in the job `app`), and `--where`.

measure-setup.yml has done its work (run 51993522604) and is gone from here.

Both are on the branch send-534-rebased. Still to go on it: `0003-short-parts-first.patch`, each machine runs its short parts first. The repair of test_pair is the one of cl-1.send.conductor, 28c89bb3.
