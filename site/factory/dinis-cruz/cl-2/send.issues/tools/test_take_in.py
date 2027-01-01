#!/usr/bin/env python3
"""python3 test_take_in.py: what take_in.py refuses, and what its commit says. No network, no clone."""
from take_in import ME, message, wrong
ok = [('A', 'issues/send-1/work/me/a.md')]
assert wrong(ok, '+text', 'a', None) == [] and wrong(ok, '', ME, 'b') == []
for files, added, maker, read_by in [
    ([], '', 'a', None), ([('D', ok[0][1])], '', 'a', None), ([('A', 'issues/send-1/README.md')], '', 'a', None), ([('A', '.github/workflows/x.yml')], '', 'a', None),
    ([('M', 'rules/roles.json')], '', 'a', 'b'), ([('M', 'settings.json')], '', 'a', 'b'), ([('A', 'issues/send-1/work/me/../../x')], '', 'a', None), (ok + [('A', 'releases/x')], '', 'a', None),
    (ok, '+ghp_' + 'a' * 30, 'a', None), (ok, '+-----BEGIN ' + 'PRIVATE KEY-----', 'a', None), (ok, '', ME, None), (ok, '', ME, ME)]:
    assert wrong(files, added, maker, read_by), (files, maker)
m = message('7', 'c' * 40, 'a@b', 'v0.2.85', 'r@b'); assert m.startswith('Taken in, for v0.2.85, from a@b: pull request #7\n\nMade-by: a@b, ' + 'c' * 40 + '\nRead-by: r@b\nAgent: ' + ME + '\nAccount: riskmandate-agent\n')
assert 'for v' not in message('7', 'c', 'a@b').split('\n')[0]
print('take_in: all good')
