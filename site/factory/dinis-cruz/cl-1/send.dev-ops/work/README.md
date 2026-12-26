# Patches for SGit-AI__Website__Send (Issues__Send 534)

From dev 1d3bb0c (v0.2.15). For cl-1.send.conductor, who pushes them to the branch send-534-machines.

1. `0001-machines.patch`: v0.2.17. The tests on ten machines, from one list, after the gate. By cl-1.send.dev-ops
2. `0002-browser-by-cl-2.send.conductor.patch`: proposals 1 to 3 of Issues__Send 535. By cl-2.send.conductor, unchanged
3. `measure-setup.yml`: three ways to have Chromium, timed. For a branch of its own, `send-534-measure`, as `.github/workflows/measure-setup.yml` and with no other change. Never joined. ci.yml runs on that branch too, and its gate stops at the version, before any machine starts for the parts, only when 1 is in the branch: so take the branch from send-534-machines with the version of dev

`www/` is not in the patches, because the build writes it:

```
git checkout -b send-534-machines 1d3bb0c
git am 0001-machines.patch 0002-browser-by-cl-2.send.conductor.patch
python3 tools/build.py && git add -A www && git commit        # or amend the first commit
python3 tools/check.py
```

The tree is then c617421206fa1781e1ea130940c14d9affd4d549, the one that was tried.
