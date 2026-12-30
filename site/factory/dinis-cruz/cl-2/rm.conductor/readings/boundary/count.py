#!/usr/bin/env python3
"""Count what the "boundary" rows of the sixteen policies name. Reads JSON only, runs nothing from a policy.

usage: python3 -I count.py <folder>
The folder holds one folder for each policy, with data/grant.json and data/delta.json in it.
The class of each row is a judgement by a reader, in classes.json beside this file. The script only counts.
"""
import collections, json, pathlib, sys
here = pathlib.Path(__file__).resolve().parent
root = pathlib.Path(sys.argv[1])
classes = json.loads((here / "classes.json").read_text())["rows"]
key = {(r["policy"], r["capability"]): r for r in classes}
total = bound = 0
by = collections.Counter()
table = []
for g in sorted(root.glob("*/data/grant.json")):
    slug = g.parts[-3]
    rows = json.loads(g.read_text())["grant"]
    delta = json.loads((g.parent / "delta.json").read_text())
    total += len(rows)
    b = [r for r in rows if r["barrier"] == "boundary"]
    bound += len(b)
    excess = set(delta["excess"])
    old = len(delta["unbounded_excess"])
    c = collections.Counter()
    for r in b:
        k = key.pop((slug, r["capability"]))      # stops here if a row has no class
        assert k["names"] == r["control"], (slug, r["capability"], "the text has changed")
        by[k["class"]] += 1
        if r["capability"] in excess:
            c[k["class"]] += 1
    assert old == sum(1 for r in rows if r["capability"] in excess and r["barrier"] != "boundary")
    table.append((slug, len(rows), len(b), len(excess), old, old + c["permission"], old + c["permission"] + c["both"]))
assert not key, key
print(f"policies {len(table)}, rows {total}, boundary {bound}, " + ", ".join(f"{k} {v}" for k, v in sorted(by.items())))
print("policy | rows | boundary | not asked for | of these without a boundary: published | if 'permission' does not count | and if 'both' does not count")
for t in table: print(" | ".join(map(str, t)))
print("all | " + " | ".join(str(sum(t[i] for t in table)) for i in range(1, 7)))
