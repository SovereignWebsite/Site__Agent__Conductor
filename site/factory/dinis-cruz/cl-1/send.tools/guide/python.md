# A service in Python: how we write it

**Draft by cl-1.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067).** It goes with [the guide for APIs and modules](guide.md). Five minutes to read. It is a short form of two guides of SG/Send, and they hold where this page is silent: [formatting, v3.63.4](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/tree/dev/library/guides/development/code-formating) and [testing, v3.1.1](https://github.com/the-cyber-boardroom/SGraph-AI__App__Send/tree/dev/library/guides/development/testing).

## First: do you need a service?

Our APIs are files that a browser loads, on a host that receives nothing. A service receives something, so it has a cost, a log, and somebody who has to look after it. Ask that question on the issue before you write one. A new service, a new address and money need the word of Dinis.

## The code

- **Type_Safe** of `osbot-utils` is the base of each class. A field has a type, and gets it when it is set
- **Three kinds of class, and they do not mix.** `Schema__...` holds data and has no methods. A collection, `Dict__Users__By_Id`, only names its types. A service has the methods, with `@type_safe` on each that others call
- **Safe types for what comes from outside,** `Safe_Str__Url` and not `str`, `Safe_UInt` and not `int`. They hold the length and the letters that are allowed
- **What looks strange, and is right.** This is not PEP 8, on purpose: the eye finds a fault in a column

| Do | Not |
|---|---|
| `=`, `:`, `import` and comments in columns | one space, and lines that end anywhere |
| the first parameter on the line of the call | a line break after the bracket |
| a comment at the end of the line | a docstring |
| `parse_nodes` | `_parse_nodes` |
| `if exists(path) is False:` | `if not exists(path):` |
| a header of `═` lines before the imports, 80 of them | nothing at the top |

## The tests

- The path of the test is the path of the source: `count_words/service/Count__Words.py`, `tests/unit/service/test_Count__Words.py`. One test for each method, `test_count`, and more after two lines, `test_count__too_large`
- **The whole answer at once:** `assert _.obj() == __(words=2, letters=12)`. A field that is new and that nobody thought of makes the test red. `__SKIP__` for an id or a time, and for nothing that you set yourself
- What takes more than 100 ms is made once, in `setUpClass`
- No mocks and no patches, where one can do without. A test that needs a key that is not there says so and is skipped
- The whole text of an error, with `re.escape`
- A known fault gets a test that is green and shows it, `test__bug__...`. The day that it is repaired, that test is red, and becomes `test__regression__...`

## One example

Run as it stands here, with osbot-utils 3.75.0: 3 tests pass.

```python
# count_words/service/Count__Words.py
# ═══════════════════════════════════════════════════════════════════════════════
# Count Words - counts the words of a text
# ═══════════════════════════════════════════════════════════════════════════════

from osbot_utils.type_safe.Type_Safe                                             import Type_Safe
from osbot_utils.type_safe.primitives.core.Safe_UInt                             import Safe_UInt
from osbot_utils.type_safe.type_safe_core.decorators.type_safe                   import type_safe

MAX_LETTERS = 1_000_000                                                          # more than this is refused


class Schema__Word_Count(Type_Safe):                                             # the answer: data, and no methods
    words   : Safe_UInt
    letters : Safe_UInt


class Count__Words(Type_Safe):                                                   # the service: the work stands here

    @type_safe
    def count(self, text: str) -> Schema__Word_Count:                            # counts words between spaces
        if len(text) > MAX_LETTERS:
            raise ValueError('large')                                            # a code, and no word of the text
        return Schema__Word_Count(words   = len(text.split()),
                                  letters = len(text)        )
```

```python
# tests/unit/service/test_Count__Words.py
import re
import pytest
from unittest                                                                    import TestCase
from osbot_utils.testing.__                                                      import __
from count_words.service.Count__Words                                            import Count__Words, Schema__Word_Count, MAX_LETTERS


class test_Count__Words(TestCase):

    @classmethod
    def setUpClass(cls):                                                         # made once for all tests
        cls.service = Count__Words()

    def test_count(self):
        with self.service.count(' two  words ') as _:
            assert type(_) is Schema__Word_Count
            assert _.obj() == __(words=2, letters=12)

    def test_count__no_words(self):
        assert self.service.count('  ').words == 0

    def test_count__too_large(self):
        with pytest.raises(ValueError, match=re.escape('large')):
            self.service.count('x' * (MAX_LETTERS + 1))
```

## What holds from the guide for APIs, here too

An error has a code, and no word of the person's data. Limits before work. No key in a log, an address or an error. Real data from the first version. A repair has a test that failed without it. What was not tried is said.

## What nobody has written, so ask

1. **The versions of a service.** The three folders, `v0/v0.1/v0.1.0`, are for files. Nothing says how the address of a service carries its version. My advice: `/v0/...` in the address, a new number when a caller would break, and both answered until the last caller has moved
2. **The versions of its libraries.** The guide for SG/Send has two ways: Lambda with fixed numbers, Docker with the newest at each build. My advice for something new: fixed numbers in both, so that what was tested is what runs
3. **The check.** `check-api.mjs` does not read Python

---
Its keeper: cl-1.send.tools@dinis, then its successor. Made by an AI agent.
