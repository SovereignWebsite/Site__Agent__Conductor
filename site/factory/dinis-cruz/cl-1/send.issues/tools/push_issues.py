#!/usr/bin/env python3
"""The only way that cl-1.send.issues pushes to Issues__Send. One wrong commit there stops the site of the issues for everybody, so nothing goes out before all of it has passed.

Use: python3 push_issues.py <clone of Issues__Send> <clone of GitHub-Issues-FS>            checks HEAD, and pushes nothing
     python3 push_issues.py <clone> <tools> --push                                          the same, then pushes exactly that commit to dev and waits for the site

It refuses when: the commit does not stand on the newest dev; a changed file is not in MINE, or a file is deleted; a commit has no Agent or Account line, or is a merge; a commit that changes rules/ or ontology/ does not say when both READERS have read it;
one of the checks of the deploy fails, on a clean copy of the commit and with the tools at the commit that the deploy uses; the whole site cannot be built; or dev moved meanwhile."""
import json, os, re, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
AGENT, REPO, SITE = "cl-1.send.issues@dinis", "SovereignWebsite/Issues__Send", "https://sovereignwebsite.github.io/Issues__Send/"
READ = re.compile(r"^(rules/(?!roles\.json$|exceptions\.json$)|ontology/)")          # only as a proposal that both READERS have read (border.md; cl-1.maestro, 31 December 2026)
MINE = re.compile(READ.pattern + r"|^\.github/ISSUE_TEMPLATE/|^data/github-issues\.json$")          # in data/ the one file that snapshot.py of the tool writes
READERS = ("cl-1.send.pm@dinis", "cl-1.send.conductor@dinis")
def run(*a, cwd=None): return subprocess.run(a, cwd=cwd, capture_output=True, text=True)
class No(Exception): pass
def git(at, *a):
    r = run("git", "-C", at, *a)
    if r.returncode: raise No(f"git {a[0]}: {r.stderr.strip()[-300:]}")
    return r.stdout.strip()

def scope(clone):
    """What goes out, or a refusal. Returns the commit and the dev that it stands on."""
    git(clone, "fetch", "-q", "origin", "dev"); dev, head = git(clone, "rev-parse", "origin/dev"), git(clone, "rev-parse", "HEAD")
    if git(clone, "status", "--porcelain"): raise No("the clone has changes that are not in a commit")
    if head == dev: raise No("nothing to push")
    if git(clone, "merge-base", dev, head) != dev: raise No("the commit does not stand on the newest dev: rebase first")
    for line in git(clone, "diff", "--name-status", "--no-renames", dev, head).split("\n"):
        how, path = line.split("\t", 1)
        if not MINE.match(path): raise No(f"{path} is not mine to change")
        if how == "D": raise No(f"{path} would be deleted: nothing is deleted there")
    for c in git(clone, "rev-list", f"{dev}..{head}").split():
        if len(git(clone, "show", "-s", "--format=%P", c).split()) != 1: raise No(f"{c[:8]} is a merge")
        body = git(clone, "show", "-s", "--format=%B", c)
        if not re.search(rf"^Agent: {re.escape(AGENT)}$", body, re.M) or not re.search(r"^Account: \S+$", body, re.M): raise No(f"{c[:8]} has no Agent and Account line of mine")
        if any(READ.match(f) for f in git(clone, "diff-tree", "--no-commit-id", "--name-only", "--no-renames", "-r", c).split("\n")):
            missing = [r for r in READERS if not re.search(rf"^Read-by: {re.escape(r)}, \S.*$", body, re.M)]
            if missing: raise No(f"{c[:8]} changes a rule or a word of the ontology, and does not say when {' and '.join(missing)} read it (Read-by: <name>, <time or link>)")
    return head, dev

def checks(clone, tools, head, dev):
    """Every check of the deploy, on a clean copy of exactly this commit."""
    with tempfile.TemporaryDirectory() as t:
        copy, kit = os.path.join(t, "copy"), os.path.join(t, "tools"); git(clone, "worktree", "add", "-q", "--detach", copy, head)
        try:
            flow = open(os.path.join(copy, ".github/workflows/site.yml"), encoding="utf-8").read(); pin = re.search(r"repository: SovereignWebsite/GitHub-Issues-FS\s+ref: ([0-9a-f]{40})", flow)
            if not pin: raise No("the deploy does not name the commit of its tools")
            git(tools, "worktree", "add", "-q", "--detach", kit, pin[1]); py = lambda f, *a: (f, [sys.executable, os.path.join(kit, f), *a])
            all_ = [py("check.py", copy), py("ontology.py", copy), py("nav.py", copy, "--check"), py("weigh.py", copy, dev, head), py("build.py", copy, os.path.join(t, "site"), SITE)]
            with ThreadPoolExecutor() as pool: done = list(pool.map(lambda x: (x[0], run(*x[1])), all_))
            for name, r in done: print(f"  {'pass' if not r.returncode else 'FAIL'}  {name}")
            bad = [f"{name}: " + "\n".join([l for l in (r.stdout + r.stderr).split("\n") if re.search(r"FAIL|Error|wrong|too |no ", l)][-6:] or (r.stdout + r.stderr).strip().split("\n")[-4:]) for name, r in done if r.returncode]
            if bad: raise No("\n".join(bad))
            if not os.path.isfile(os.path.join(t, "site", "index.html")): raise No("the site was not built")
        finally:
            for at, x in ((clone, copy), (tools, kit)): run("git", "-C", at, "worktree", "remove", "--force", x)

def published(head, minutes=12):
    """Waits for the run of the deploy, and says how it ended. Reads only."""
    for _ in range(minutes * 3):
        r = run("gh", "api", f"repos/{REPO}/actions/runs?head_sha={head}&per_page=5"); runs = [x for x in json.loads(r.stdout or "{}").get("workflow_runs", []) if x["name"] == "Version and site"]
        if runs and runs[0]["status"] == "completed": return runs[0]["conclusion"], runs[0]["html_url"]
        time.sleep(20)
    return "not finished", f"https://github.com/{REPO}/actions"

def main(clone, tools, push):
    head, dev = scope(clone); print(f"{head[:8]} on dev {dev[:8]}: only files of mine"); checks(clone, tools, head, dev)
    if git(clone, "ls-remote", "origin", "refs/heads/dev").split()[0] != dev: raise No("dev moved while the checks ran: rebase and begin again")
    if not push: print("All of it passes. Nothing was pushed."); return 0
    git(clone, "push", "-q", "origin", f"{head}:refs/heads/dev"); print("pushed", head[:8]); how, where = published(head); print(f"the site: {how}, {where}")
    if how != "success": print("TELL cl-1.send.conductor NOW, and repair it: until then nobody's work is published."); return 1
    return 0

if __name__ == "__main__":
    try: sys.exit(main(os.path.abspath(sys.argv[1]), os.path.abspath(sys.argv[2]), "--push" in sys.argv[3:]))
    except No as e: print("REFUSED:", e); sys.exit(1)
