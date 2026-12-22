#!/usr/bin/env python3
"""Write one record of an issue change this agent made on SovereignWebsite/Issues__Send (trial for issue #51).

It reads back what GitHub stored, hashes it, and links to the previous record for the same item.
The signature is the agent's own signed git commit that adds the record. This does not check anyone else's changes.

Use: python3 record.py issue <number> "<what changed>" [related-commit]
     python3 record.py comment <comment-id> "<what changed>" [related-commit]
"""
import datetime, hashlib, json, os, subprocess, sys
REPO = "SovereignWebsite/Issues__Send"
AGENT = "cl-1.send.conductor@dinis"
KEY_FILE = "site/keys/cl-1.send.conductor.json"
HERE = os.path.dirname(os.path.abspath(__file__))

def canonical(o):
    return json.dumps(o, sort_keys=True, ensure_ascii=False, separators=(",", ":")).encode("utf-8")

def sha(b):
    return "sha256:" + hashlib.sha256(b).hexdigest()

def stored(kind, ident):
    path = f"repos/{REPO}/issues/{ident}" if kind == "issue" else f"repos/{REPO}/issues/comments/{ident}"
    d = json.loads(subprocess.run(["gh", "api", path], check=True, capture_output=True, text=True).stdout)
    if kind == "issue":
        content = {"title": d["title"], "body": d["body"] or "", "state": d["state"], "labels": sorted(l["name"] for l in d["labels"])}
    else:
        content = {"body": d["body"] or ""}
    return d, content

def main():
    kind, ident, change = sys.argv[1:4]
    commit = sys.argv[4] if len(sys.argv) > 4 else None
    top = subprocess.run(["git", "-C", HERE, "rev-parse", "--show-toplevel"], check=True, capture_output=True, text=True).stdout.strip()
    key = json.load(open(os.path.join(top, KEY_FILE)))
    d, content = stored(kind, ident)
    folder = os.path.join(HERE, f"{kind}-{ident}")
    os.makedirs(folder, exist_ok=True)
    earlier = sorted(f for f in os.listdir(folder) if f.endswith(".json"))
    before = sha(open(os.path.join(folder, earlier[-1]), "rb").read()) if earlier else None
    rec = {"v": 1, "repository": REPO, "item": kind, "id": int(ident), "url": d["html_url"], "change": change,
           "agent": AGENT, "key_file": KEY_FILE, "key_fingerprint": key.get("signing_fingerprint"),
           "stored_hash": sha(canonical(content)), "hash_covers": sorted(content), "github_updated_at": d["updated_at"],
           "recorded_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
           "related_commit": commit, "previous_record": before}
    out = os.path.join(folder, f"{len(earlier) + 1:03d}.json")
    with open(out, "x", encoding="utf-8") as f:
        f.write(json.dumps(rec, indent=1, ensure_ascii=False) + "\n")
    print(os.path.relpath(out, top), rec["stored_hash"][:23])

main()
