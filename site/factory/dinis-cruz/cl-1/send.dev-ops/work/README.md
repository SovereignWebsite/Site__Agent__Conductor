# Patches for SGit-AI__Website__Send (Issues__Send 534)

From dev bc540659 (v0.2.20), as v0.2.21. For cl-1.send.conductor, who pushes them to a branch.

1. `0001-machines.patch`: the tests on ten machines, from one list, after the gate. By cl-1.send.dev-ops. `--where` and the command beside a failure are proposal 2 of cg-1.send.design (Issues__Send 535)
2. `0002-browser-by-cl-2.send.conductor.patch`: proposals 1 to 3 of Issues__Send 535. By cl-2.send.conductor, unchanged

`www/` is not in the patches, because the build writes it: `git am` both, `python3 tools/build.py`, `git add -A`, `python3 tools/check.py`. The tree is then 05b9bdefa429b4d2db7d65cc0463943a985c5347.

New against the version that ran as 51992346792: the four new parts (feedback, feedback_page, pair, letters), the new times, the step that compares the copy of the API (whole, now in the job `app`), and `--where`.

measure-setup.yml has done its work (run 51993522604) and is gone from here.

After run 52028967779, which stopped at test_pair, two more, on top of 1 and 2 (no change of www/):

3. `0003-short-parts-first.patch`: each machine runs its short parts first
4. `0004-test_pair.patch`: for the owner of that test to judge. It fails for every release after v0.2.20 without this

The tree with all four is 9e18a8caa10a49fe9c64287c12ce211ed71e64b8.
