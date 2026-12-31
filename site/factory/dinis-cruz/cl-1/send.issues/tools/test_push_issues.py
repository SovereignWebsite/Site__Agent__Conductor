#!/usr/bin/env python3
"""Tests of push_issues.py, in repositories made for the purpose, with tools that pass or fail on purpose. No network. Use: python3 test_push_issues.py"""
import os, subprocess, sys, tempfile, unittest
from unittest import mock
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import push_issues as p
ENV = {**os.environ, "GIT_CONFIG_GLOBAL": os.devnull, "GIT_AUTHOR_NAME": "t", "GIT_AUTHOR_EMAIL": "t@t", "GIT_COMMITTER_NAME": "t", "GIT_COMMITTER_EMAIL": "t@t"}
OK = "\n\nAgent: cl-1.send.issues@dinis\nAccount: Someone\nRead-by: cl-1.send.pm@dinis, 2026-12-31T13:00Z\nRead-by: cl-1.send.conductor@dinis, 2026-12-31T13:01Z\n"
class T(unittest.TestCase):
    def setUp(s):
        t = tempfile.TemporaryDirectory(); s.addCleanup(t.cleanup); s.t = t.name; mock.patch.dict(os.environ, ENV).start(); s.addCleanup(mock.patch.stopall)
        s.tools = s.repo("tools", {f: "import sys, os\n" + ("os.makedirs(sys.argv[2]); open(sys.argv[2] + '/index.html', 'w').write('x')\n" if f == "build.py" else "") + f"sys.exit(os.path.exists(os.path.join(sys.argv[1], 'rules', 'break-{f}')))\n" for f in ("check.py", "ontology.py", "nav.py", "weigh.py", "build.py")})
        pin = s.git(s.tools, "rev-parse", "HEAD"); s.write(s.tools, "check.py", "raise SystemExit('the newest tools, which the deploy does not use')\n"); s.commit(s.tools, "newer")
        s.first = s.repo("first", {"rules/a.md": "a\n", "rules/roles.json": "{}", "issues/send-1/README.md": "x\n", "data/x.json": "{}", ".github/workflows/site.yml": f"      repository: SovereignWebsite/GitHub-Issues-FS\n          ref: {pin}\n"})
        s.git(s.t, "clone", "-q", "--bare", "first", "hub.git"); s.git(s.t, "clone", "-q", "-b", "dev", "hub.git", "mine"); s.git(s.t, "clone", "-q", "-b", "dev", "hub.git", "other"); s.mine, s.other = s.t + "/mine", s.t + "/other"
    def git(s, at, *a): return subprocess.run(["git", "-C", at, *a], check=True, capture_output=True, text=True, env=ENV).stdout.strip()
    def write(s, at, f, text): os.makedirs(os.path.dirname(os.path.join(at, f)) or at, exist_ok=True); open(os.path.join(at, f), "w").write(text)
    def commit(s, at, m): s.git(at, "add", "-A"); s.git(at, "commit", "-qm", m)
    def repo(s, name, files):
        at = f"{s.t}/{name}"; os.makedirs(at); s.git(at, "init", "-q", "-b", "dev"); [s.write(at, f, x) for f, x in files.items()]; s.commit(at, "first"); return at
    def change(s, f="rules/a.md", text="b\n", m="A rule" + OK): s.write(s.mine, f, text); s.commit(s.mine, m)
    def dev(s): return s.git(s.t + "/hub.git", "rev-parse", "dev")
    def no(s, words, push=True):
        was = s.dev()
        with s.assertRaisesRegex(p.No, words): p.main(s.mine, s.tools, push)
        s.assertEqual(s.dev(), was, "nothing went out"); s.assertEqual(s.git(s.mine, "worktree", "list").count("\n"), 0, "no copy is left")
    def test_it_goes_out_only_when_asked(s):
        s.change(); was = s.dev(); s.assertEqual(p.main(s.mine, s.tools, False), 0); s.assertEqual(s.dev(), was)
        with mock.patch.object(p, "published", return_value=("success", "x")): s.assertEqual(p.main(s.mine, s.tools, True), 0)
        s.assertEqual(s.dev(), s.git(s.mine, "rev-parse", "HEAD"))
    def test_a_site_that_fails_after_the_push_is_said(s):
        s.change()
        with mock.patch.object(p, "published", return_value=("failure", "x")): s.assertEqual(p.main(s.mine, s.tools, True), 1)
    def test_files_that_are_not_mine(s):
        for f in ("issues/send-1/README.md", "rules/roles.json", "rules/exceptions.json", ".github/workflows/site.yml", "settings.json", "releases/x/README.md", "README.md", "skills/x/SKILL.md", "library/a.md", "data/x.json"):
            with s.subTest(f): s.change(f, "changed\n"); s.no("not mine"); s.git(s.mine, "reset", "-q", "--hard", "origin/dev")
    def test_moving_a_file_away_from_somebody(s): s.git(s.mine, "mv", "issues/send-1/README.md", "rules/b.md"); s.commit(s.mine, "m" + OK); s.no("not mine")
    def test_a_rule_names_both_who_read_it(s):
        both = OK.strip("\n").split("\n")
        for f in ("rules/a.md", "ontology/a.json"):
            for m, who in (("\n".join(both[:2]), "send.pm@dinis and cl-1.send.conductor"), ("\n".join(both[:3]), "when cl-1.send.conductor"), ("\n".join([*both[:2], both[3]]), "when cl-1.send.pm"), ("\n".join([*both[:3], "Read-by: cl-1.send.conductor@dinis"]), "when cl-1.send.conductor")):
                with s.subTest(f + who): s.change(f, "new\n", "A rule\n\n" + m); s.no(who); s.git(s.mine, "reset", "-q", "--hard", "origin/dev")
    def test_a_form_and_the_list_of_the_tool_need_no_reader(s):
        for f in (".github/ISSUE_TEMPLATE/task.yml", "data/github-issues.json"): s.change(f, "new\n", "A form" + OK.split("Read-by")[0])
        s.assertEqual(p.main(s.mine, s.tools, False), 0)
    def test_nothing_is_deleted(s): s.git(s.mine, "rm", "-q", "rules/a.md"); s.commit(s.mine, "m" + OK); s.no("deleted")
    def test_each_check_stops_it(s):
        for f in ("check.py", "ontology.py", "nav.py", "weigh.py", "build.py"):
            with s.subTest(f): s.change("rules/break-" + f, "x"); s.no(f); s.git(s.mine, "reset", "-q", "--hard", "origin/dev")
    def test_the_names(s): s.change(m="no names"); s.no("Agent and Account")
    def test_each_commit_is_looked_at(s): s.change(m="no names"); s.change(text="c\n"); s.no("Agent and Account")
    def test_what_is_not_in_a_commit(s): s.change(); s.write(s.mine, "rules/a.md", "later\n"); s.no("not in a commit")
    def test_nothing_to_push(s): s.no("nothing to push")
    def test_an_old_dev(s): s.change(); s.write(s.other, "data/x.json", "[]"); s.commit(s.other, "o"); s.git(s.other, "push", "-q"); s.no("rebase first")
    def test_dev_moves_during_the_checks(s):
        s.change(); real = p.checks
        def slow(*a): real(*a); s.write(s.other, "data/x.json", "[]"); s.commit(s.other, "o"); s.git(s.other, "push", "-q")
        with mock.patch.object(p, "checks", slow), s.assertRaisesRegex(p.No, "dev moved"): p.main(s.mine, s.tools, True)
        s.assertEqual(s.dev(), s.git(s.other, "rev-parse", "HEAD"))
    def test_a_merge(s):
        s.change(); s.git(s.mine, "checkout", "-qb", "x", "origin/dev"); s.change("rules/c.md"); s.git(s.mine, "merge", "-q", "--no-ff", "-m", "m" + OK, "dev"); s.no("merge")
if __name__ == "__main__": unittest.main()
