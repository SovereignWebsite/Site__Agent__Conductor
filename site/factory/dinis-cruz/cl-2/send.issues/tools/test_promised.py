"""python3 test_promised.py : the words are made up, in the forms that our comments have. GitHub is not asked."""
import json
import unittest
from unittest import mock

import promised as p

LIVE = (0, 2, 77)
c = lambda body, who='MEMBER', url='u': {'body': body, 'author_association': who, 'html_url': url}
kind = lambda *cs: p.judge(cs, LIVE)[:2]


class T(unittest.TestCase):
    def test_kinds(self):
        for words, want in {
            'Taken in as 7c1890b9, for v0.2.78. In a good hour': ('later', 'v0.2.78'),
            'Taken in as 7c1890b9, for v0.2.77.': ('promised', 'v0.2.77'),
            'Taken in as 7c1890b9, for v0.10.0.': ('later', 'v0.10.0'),
            'Taken in as a signed commit on dev, and joined for v0.2.60.': ('promised', 'v0.2.60'),
            'Taken in as 7c1890b9, and joined for the next version.': ('promised', None),
            'Taken in as 7c1890b9, only the files in your own folder.': ('kept', None),
            '**cl-9.x:** Taken in as it is, with 7c1890b9 on `dev`': ('kept', None),
            'Taken in with my commit, beside the other version, which goes live with v0.2.14.': ('kept', None),
            'Thank you. I look at it tonight, for v0.2.70.': ('silent', None),
            'This is not taken in: v0.2.70 has it already.': ('silent', None),
            '> Taken in as 7c1890b9, for v0.2.70.\n\nWhen?': ('silent', None),
            None: ('silent', None)}.items(): self.assertEqual(kind(c(words)), want, words)

    def test_who(self):
        for who in ('NONE', 'CONTRIBUTOR', 'FIRST_TIME_CONTRIBUTOR'): self.assertEqual(kind(c('Taken in as 7c1890b9, for v0.2.70.', who)), ('silent', None))

    def test_the_promise_wins(self):
        a, b = c('Taken in as 7c1890b9.', url='a'), c('Taken in, and joined for v0.2.70.', url='b')
        for cs in ([a, b], [b, a]): self.assertEqual(p.judge(cs, LIVE), ('promised', 'v0.2.70', 'b'))

    def test_missing(self):
        o = lambda pr, kind, verdict: {'pr': pr, 'kind': kind, 'verdict': verdict}
        self.assertEqual({k: len(v) for k, v in p.missing([o(1, 'patch', 'not in'), o(1, 'patch', 'part'), o(2, 'patch', 'in'), o(3, 'code', 'not in'), o(4, 'patch', 'seen: in'), o(5, 'patch', 'in the release')]).items()}, {1: 2})

    def test_newest(self):
        self.assertEqual(p.newest(['v0.2.9', 'v0.2.77', 'v0.2.78-try', 'x']), LIVE)
        with self.assertRaises(SystemExit): p.newest(['x'])

    def test_no_answer_is_no_list(self):
        with mock.patch.object(p.subprocess, 'run', return_value=mock.Mock(returncode=1, stdout='', stderr='no')), self.assertRaises(SystemExit): p.comments(1)
        with mock.patch.object(p.subprocess, 'run', side_effect=[mock.Mock(returncode=0, stdout=json.dumps([1] * 100)), mock.Mock(returncode=0, stdout='[2]')]): self.assertEqual(len(p.comments(1)), 101)


if __name__ == '__main__': unittest.main()
