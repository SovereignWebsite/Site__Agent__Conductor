#!/usr/bin/env python3
"""Tries the change of reader for the gate of Site__Skills in a throwaway copy, with keys made up here. It changes nothing else.

  python3 -I try_switch.py <clone of Site__Skills, dev> <skill_check.py of form 0.7>

It needs PyYAML, git and ssh-keygen, and no network. The made-up keys end with the folder."""
import hashlib, json, os, re, shutil, subprocess, sys, tempfile

OLD, NEW = "cl-1.security.semgrep", "cl-2.security"       # NEW is the proposal: put the name of the reader here
SPACE, AT = "semgrep-attestation", "2026-12-31T00:00:00Z"
SKILL = "site/skills/sgit/0.2.1"


def once(text, a, b):
    assert text.count(a) == 1, f"{a!r} stands there {text.count(a)} times, and not once"
    return text.replace(a, b)


def switch(program):
    """The lines of skill_check.py that name the reader."""
    e = OLD.replace(".", r"\."); n = NEW.replace(".", r"\.")
    program = once(program, f'READER = re.compile(r"{e}@dinis', f'READER = re.compile(r"{n}@dinis')
    program = once(program, f'READS, SPACE = "{OLD}@dinis"', f'READS, SPACE = "{NEW}@dinis"')
    program = once(program, f'os.path.join(keys, "{OLD}.json")', f'os.path.join(keys, "{NEW}.json")')
    program = once(program, f"no security reading by {OLD} says", f"no security reading by {NEW} says")
    return once(program, f"signed by the key of {OLD}, and", f"signed by the key of {NEW}, and")


def key(folder, name):
    p = os.path.join(folder, name)
    subprocess.run(["ssh-keygen", "-q", "-t", "ecdsa", "-b", "256", "-N", "", "-C", "made-up", "-f", p], check=True)
    ssh = " ".join(open(p + ".pub").read().split()[:2])
    return p, {"agent": NEW + "@dinis", "status": "active", "ssh": ssh, "signing_fingerprint": "sha256:" + hashlib.sha256(ssh.encode()).hexdigest()[:16]}


def sign(private, version, public):
    """A made-up reading of the files that are there, signed, and its line in the listing."""
    l = os.path.join(version, "listing.json"); d = json.load(open(l)); sha = d["hash"]["sha256"]
    r = os.path.join(version, "reading.json"); sig = r + ".sig"
    json.dump({"kind": "security-reading", "of_sha256": sha, "result": "yes", "at": AT, "who": NEW + "@dinis", "key": public["signing_fingerprint"], "what": "made up, for a test"}, open(r, "w"), indent=2)
    if os.path.exists(sig): os.remove(sig)
    subprocess.run(["ssh-keygen", "-q", "-Y", "sign", "-f", private, "-n", SPACE, r], check=True, capture_output=True)
    d["checks"] = [c for c in d["checks"] if c["kind"] != "security-reading"] + [{"kind": "security-reading", "at": AT, "who": NEW + "@dinis", "what": "made up, for a test", "result": "yes", "of_sha256": sha, "key": public["signing_fingerprint"],
        "reference": "https://github.com/SovereignWebsite/Site__Platform__Semgrep/blob/" + "0" * 40 + "/case-studies/skills/made-up.json"}]
    json.dump(d, open(l, "w"), indent=1, ensure_ascii=False)


def main(site, new_program):
    ok = True
    with tempfile.TemporaryDirectory() as t:
        good, public = key(t, "good"); other, _ = key(t, "other")
        def run(what, want, program, keys, change=lambda v: None):
            nonlocal ok
            c = tempfile.mkdtemp(dir=t); skills = os.path.join(c, "skills"); shutil.copytree(os.path.join(site, "site/skills"), skills)
            v = os.path.join(skills, "sgit/0.2.1"); change(v)
            p = os.path.join(c, "skill_check.py"); open(p, "w").write(program); k = os.path.join(c, "keys"); os.mkdir(k)
            for name, body in keys.items(): json.dump(body, open(os.path.join(k, name + ".json"), "w"))
            r = subprocess.run([sys.executable, "-I", p, "site", skills, k], capture_output=True, text=True)
            right = r.returncode == want; ok &= right
            print(("right  " if right else "WRONG  ") + what + (": passes" if r.returncode == 0 else ": stops"))
            for x in (r.stdout + r.stderr).strip().split("\n")[:-1]: print("         " + x.strip()[:200])
        ci = os.path.join(site, ".github/ci"); today = open(os.path.join(ci, "skill_check.py")).read()
        old = json.load(open(os.path.join(ci, "skills-keys", OLD + ".json"))); after = switch(open(new_program).read())
        def field(v):
            l = os.path.join(v, "listing.json"); d = json.load(open(l)); d.setdefault("run_before_reading", []); json.dump(d, open(l, "w"), indent=1, ensure_ascii=False)
        def all_of_it(v): field(v); sign(good, v, public)
        def wrong_key(v): field(v); sign(other, v, public)
        def changed(v):
            all_of_it(v); open(os.path.join(v, "files/sgit/SKILL.md"), "a").write("one line more\n")
        run("the site as it is, with the gate as it is", 0, today, {OLD: old})
        run("the new gate, and sgit still with the reading of the old reader", 1, after, {NEW: public}, field)
        run("the new gate, and the new reading of sgit in the same release", 0, after, {NEW: public}, all_of_it)
        run("the new reading, with the gate as it is", 1, today, {OLD: old}, all_of_it)
        run("the new gate, and a reading signed by another key", 1, after, {NEW: public}, wrong_key)
        run("the new gate, and one line more in the skill", 1, after, {NEW: public}, changed)
        run("the new gate, and the key of the new reader is not active", 1, after, {NEW: {**public, "status": "retired"}}, all_of_it)
    print("all as expected" if ok else "NOT as expected"); return 0 if ok else 1


if __name__ == "__main__":
    if len(sys.argv) != 3: print(__doc__); sys.exit(2)
    sys.exit(main(*sys.argv[1:]))
