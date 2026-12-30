"""What the counts of the sixteen policies become when a permission is no longer counted as a boundary.
Usage: python3 -I boundary_count.py <folder with index.json and the PNG files> <boundary-rows.json>. Apache 2.0."""
import json, sys, zipfile
folder, rows = sys.argv[1], json.load(open(sys.argv[2]))["rows"]
kind = {(r["policy"], r["capability"]): r["what_it_is"] for r in rows}
seen, was, now, excess = 0, 0, 0, 0
print("| Policy | It can do | Not asked for | Of those, no boundary: said now | With this rule |\n|---|---|---|---|---|")
for p in json.load(open(f"{folder}/index.json"))["policies"]:
    z = zipfile.ZipFile(f"{folder}/{p['slug']}.png")
    parts = {x["name"]: x["file"] for x in json.loads(z.read("files/view.json"))["parts"]}
    grant, mandate = (json.loads(z.read("files/" + parts[f"data/{n}.json"])) for n in ("grant", "mandate"))
    extra = [r for r in grant["grant"] if r["capability"] not in mandate["want"]]
    for r in grant["grant"]:
        if r["barrier"] == "boundary":
            assert (p["slug"], r["capability"]) in kind, (p["slug"], r["capability"]); seen += 1
    a = sum(r["barrier"] != "boundary" for r in extra)
    b = sum(r["barrier"] != "boundary" or kind[(p["slug"], r["capability"])] == "permission" for r in extra)
    assert (len(grant["grant"]), len(extra), a) == (p["can"], p["not_asked"], p["no_boundary"])
    was, now, excess = was + a, now + b, excess + len(extra)
    print(f"| {p['name']} | {p['can']} | {len(extra)} | {a} | {'**%d**' % b if a != b else b} |")
assert seen == len(kind) == len(rows)
print(f"| **All sixteen** | | **{excess}** | **{was}** | **{now}** |")
