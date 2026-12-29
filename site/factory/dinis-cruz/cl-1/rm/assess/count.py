"""Counts the rows of the sixteen policies in pictures, from the data inside each picture.
Usage: python3 -I count.py <folder with index.json and the PNG files of
https://newsroom.sgit.ai/demos/policies-in-pictures/policies/>. Apache 2.0."""
import collections, hashlib, json, sys, zipfile
folder = sys.argv[1]
index = json.load(open(f"{folder}/index.json"))["policies"]
total = {k: collections.Counter() for k in ("barrier", "evidence", "undo")}
undo_of, fronts, wants = collections.defaultdict(set), 0, 0
for p in index:
    path = f"{folder}/{p['slug']}.png"
    same = hashlib.sha256(open(path, "rb").read()).hexdigest() == p["sha256"]
    z = zipfile.ZipFile(path)
    parts = {x["name"]: x["file"] for x in json.loads(z.read("files/view.json"))["parts"]}
    grant, mandate, delta = (json.loads(z.read("files/" + parts[f"data/{n}.json"])) for n in ("grant", "mandate", "delta"))
    for row in grant["grant"]:
        for k in total:
            total[k][row[k]] += 1
        undo_of[row["capability"]].add(row["undo"])
    fronts += p["asked"]
    wants += len(mandate["want"])
    seen = sum(r["evidence"] in ("measured", "observed") for r in grant["grant"])
    print(f"{p['slug']}: file {'ok' if same else 'CHANGED'}, can {p['can']}, seen on the thing {seen}, front says asked {p['asked']}, "
          f"mandate asks {len(mandate['want'])}, cannot do {delta['shortfall']}, grant of {grant['profile_version']}")
print("rows", sum(total["barrier"].values()), {k: dict(v) for k, v in total.items()})
print("asked on the fronts", fronts, "asked in the mandates", wants)
print("undo by capability", {k: sorted(v) for k, v in sorted(undo_of.items()) if k.startswith("read.")})
