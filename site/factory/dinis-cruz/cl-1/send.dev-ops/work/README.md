# Patches for SGit-AI__Website__Send (Issues__Send 534)

`0001-own-tools.patch`, on send-222-join at 449cb37. No change of `www/`; the tree is then 87848e9675bdae639cfd931cfc931bc26dc4fabf.

- `tests/run.mjs --install <folder>` makes one Python environment for each set of tools, and with `TOOLS=<folder>` a part finds only its own. A part whose tools are missing ends the run and is named
- `ci.yml` uses it, and no longer installs for all parts of a machine together
- `tests/parts.json`: the times of run 52031873445 for 97 parts. That run was stopped, so 12 parts keep the time they had. `examples` failed after a wait of 60 seconds, so its 77 is 137 less 60

The patches for the ten machines are on the branches send-534-rebased and send-222-join already.
