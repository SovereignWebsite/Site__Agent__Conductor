#!/usr/bin/env python3
"""Tries the gate with two readers on the real sgit 0.2.1 of Site__Skills, in a throwaway copy. The old key and its reading are the real ones,
the key of the new reader is made up here. It changes nothing else.

  python3 -I try_switch.py <clone of Site__Skills, dev> <the new skill_check.py>

It needs PyYAML and ssh-keygen, and no network."""
import hashlib, json, os, shutil, subprocess, sys, tempfile

OLD, NEW = "cl-1.security.semgrep@dinis", "cl-2.security@dinis"
SGIT = "a53f78202ade728c5847d5232657e02bc09e6fdfa82f7f73314aa1a7ceda3ced"
PLACE = "SovereignWebsite/Site__Agent__Security/site/factory/dinis-cruz/cl-2/security/readings/skills"       # named by cl-2.security, 31 December 2026


def main(site, program):
    ok = True
    with tempfile.TemporaryDirectory() as t:
        p = os.path.join(t, "new"); subprocess.run(["ssh-keygen", "-q", "-t", "ecdsa", "-b", "256", "-N", "", "-C", "made-up", "-f", p], check=True)
        ssh = " ".join(open(p + ".pub").read().split()[:2]); print_ = "sha256:" + "0" * 16
        old = open(os.path.join(site, ".github/ci/skills-keys/cl-1.security.semgrep.json"), "rb").read()
        new = json.dumps({"agent": NEW, "status": "active", "ssh": ssh, "signing_fingerprint": print_}).encode()

        def sign(v):
            l = os.path.join(v, "listing.json"); d = json.load(open(l)); r = os.path.join(v, "reading.json"); os.remove(r + ".sig")
            c = {"kind": "security-reading", "at": "2026-12-31T00:00:00Z", "who": NEW, "what": "made up, for a test", "result": "yes", "of_sha256": d["hash"]["sha256"], "key": print_}
            json.dump(c, open(r, "w")); subprocess.run(["ssh-keygen", "-q", "-Y", "sign", "-f", p, "-n", "skill-reading", r], check=True, capture_output=True)
            repository, folder = "/".join(PLACE.split("/")[:2]), "/".join(PLACE.split("/")[2:])
            d["checks"].append({**c, "reference": f"https://github.com/{repository}/blob/{'0' * 40}/{folder}/sgit-0.2.1.json"}); json.dump(d, open(l, "w"), ensure_ascii=False)

        def more(v): open(os.path.join(v, "files/sgit/SKILL.md"), "a").write("one line more\n")

        def run(what, want, retired=False, only=(SGIT,), field=True, change=lambda v: None):
            nonlocal ok
            c = tempfile.mkdtemp(dir=t); skills = os.path.join(c, "skills"); shutil.copytree(os.path.join(site, "site/skills"), skills); v = os.path.join(skills, "sgit/0.2.1")
            if field: l = os.path.join(v, "listing.json"); d = json.load(open(l)); d.setdefault("run_before_reading", []); json.dump(d, open(l, "w"), ensure_ascii=False)
            change(v); k = os.path.join(c, "keys"); os.mkdir(k)
            a = json.dumps({**json.loads(old), "status": "retired"}).encode() if retired else old
            open(os.path.join(k, "38b637fa67c2ce1f.json"), "wb").write(a); open(os.path.join(k, "new.json"), "wb").write(new)
            line = lambda agent, state, key, raw, label, readings, only: {"agent": agent, "state": state, "key": key, "key_sha256": hashlib.sha256(raw).hexdigest(), "label": label, "readings": readings, "only": only}
            json.dump({"readers": [line(NEW, "current", "new.json", new, "skill-reading", PLACE, None),
                line(OLD, "past", "38b637fa67c2ce1f.json", a, "semgrep-attestation", "SovereignWebsite/Site__Platform__Semgrep/case-studies/skills", list(only))]}, open(os.path.join(k, "readers.json"), "w"))
            r = subprocess.run([sys.executable, "-I", program, "site", skills, k], capture_output=True, text=True); right = r.returncode == want; ok &= right
            print(("right  " if right else "WRONG  ") + what + (": passes" if r.returncode == 0 else ": stops"))
            for x in (r.stdout + r.stderr).strip().split("\n")[:-1]: print("         " + x.strip()[:200])

        run("sgit with the reading that it has, by the past reader", 0)
        run("the same, when the key of the past reader is retired", 0, retired=True)
        run("the past reader, for a hash that is not on its list", 1, only=("0" * 64,))
        run("one line more in the skill", 1, change=more)
        run("sgit read again by the new reader", 0, change=sign)
        run("the listing of sgit without the field of form 0.7", 1, field=False)
    print("all as expected" if ok else "NOT as expected"); return 0 if ok else 1


if __name__ == "__main__":
    if len(sys.argv) != 3: print(__doc__); sys.exit(2)
    sys.exit(main(*sys.argv[1:]))
