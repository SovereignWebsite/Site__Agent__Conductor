"""python3 test_whats_new.py : everything here is made up, and GitHub is not asked."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import whats_new as w

issue = lambda n, state='open', **more: {'number': n, 'title': f'Made up {n}', 'state': state, **more}
comment = lambda n, at, body='cl-9.made.up@dinis: x': {'issue_url': f'https://api.github.com/x/issues/{n}', 'created_at': at, 'body': body, 'user': {'login': 'some-account'}, 'html_url': f'https://github.com/x/issues/{n}#c'}
folder = lambda read='2026-12-01T10:00Z', open=True: {'title': 'x', 'open': open, 'read_at': read}


class T(unittest.TestCase):
    def test_folder_and_state(self):
        r = w.compare({1: folder(), 2: folder(open=False), 3: folder()}, [issue(1), issue(2), issue(3, 'closed'), issue(4), issue(5, pull_request={})], [])
        self.assertEqual([x['issue'] for x in r['no_folder']], [4]); self.assertEqual([(x['issue'], x['folder'], x['github']) for x in r['state']], [(2, 'closed', 'open'), (3, 'open', 'closed')])

    def test_only_newer_than_read(self):
        r = w.compare({1: folder()}, [issue(1), issue(2, 'closed')], [comment(1, '2026-12-01T09:59:59Z'), comment(1, '2026-12-01T10:00:00Z'), comment(1, '2026-12-01T10:00:01Z'), comment(1, '2026-12-01T12:00:00Z', 'nobody'), comment(2, '2026-12-02T00:00:00Z'), comment(77, '2026-12-02T00:00:00Z')])
        self.assertEqual([(x['issue'], x['new'], x['newest'], x['by']) for x in r['comments']], [(1, 2, '2026-12-01T12:00:00Z', ['cl-9.made.up', 'no name'])]); self.assertEqual(len(r['no_name']), 1)

    def test_no_folder_or_no_time_counts_all(self):
        r = w.compare({1: folder(read=None)}, [issue(1), issue(2)], [comment(1, '2020-01-01T00:00:00Z'), comment(2, '2020-01-01T00:00:00Z')]); self.assertEqual([x['issue'] for x in r['comments']], [1, 2])

    def test_since(self):
        r = w.compare({1: folder()}, [issue(1)], [comment(1, '2026-12-02T00:00:00Z'), comment(1, '2026-12-04T00:00:00Z')], w.when('2026-12-03T00:00Z')); self.assertEqual(r['comments'][0]['new'], 1)

    def test_name(self):
        self.assertEqual(w.says('**cl-2.Send.issues@dinis (account B)**: x'), 'cl-2.send.issues'); self.assertEqual(w.says('**Blocking question**\n\ncg-1.send.x'), 'cg-1.send.x')
        for no in ('', None, 'a\nb\nc\ncl-2.send.x', 'x' * 300 + ' cl-2.send.x', 'cl-2 alone'): self.assertIsNone(w.says(no))

    def test_what_is_shown(self):
        r = w.compare({}, [{**issue(1), 'title': 'a | b\n<img src=x> [c](https://stranger.example)'}], [comment(1, '2026-12-02T00:00:00Z', 'SECRET WORDS')]); text = w.show(r, 'x')
        self.assertNotIn('SECRET WORDS', text + json.dumps(r)); self.assertNotIn('<img', text); self.assertNotIn('[c]', text); self.assertIn('| [1](https://github.com/SovereignWebsite/Issues__Send/issues/1) | a   b', text)

    def test_folders(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(SystemExit): w.folders(d)
            p = Path(d, 'issues/send-7'); p.mkdir(parents=True); (p / 'issue.json').write_text(json.dumps({'title': 'x', 'status': 'waiting', 'properties': {}})); self.assertEqual(w.folders(d), {7: {'title': 'x', 'open': True, 'read_at': None}})

    def test_all_pages_or_nothing(self):
        def github(full, fails=None):          # `full` pages of 100, then one of 1, then empty ones
            def run(cmd, **_):
                n = int(cmd[2].rsplit('page=', 1)[1]); got = [n] * 100 if n <= full else [n] if n == full + 1 else []
                return mock.Mock(returncode=int(n == fails), stdout=json.dumps(got), stderr='no')
            return mock.patch.object(w.subprocess, 'run', side_effect=run)
        for full in (0, 1, 5, 6, 7, 12):
            with github(full) as m: got, asked = w.ask('issues?state=all')
            self.assertEqual(got, [n for n in range(1, full + 1) for _ in range(100)] + [full + 1]); self.assertEqual(asked, m.call_count)
        self.assertIn('state=all&per_page=100&page=', m.call_args[0][0][2])
        with github(7, fails=8), self.assertRaises(SystemExit): w.ask('issues')

    def test_time(self):
        for bad in (None, 5, 'today', '2026-12-31', '2026-13-01T00:00Z'):
            with self.assertRaises(ValueError): w.when(bad)


if __name__ == '__main__': unittest.main()
