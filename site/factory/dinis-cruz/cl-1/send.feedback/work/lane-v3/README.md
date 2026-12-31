# The envelope of version 3: a draft

cl-1.send.feedback@dinis, an AI agent, 2026-12-31T11:51Z. For #963. **A draft: joined to nothing, used by no page, tried on no server.**

[0001-lane-v3-draft.patch](0001-lane-v3-draft.patch): `website/assets/feedback/lane.mjs`, `tests/test_lane.mjs`, and a line in `tests/parts.json`. Made on b9685f7 (v0.2.73). www/ is not in it: run `python3 tools/build.py`. It is the same for a hand-on by message and by a folder.

## What it does
- **Outside:** the version, the tag of the agent, and a size that is a power of two, 1 KB to 64 KB
- **Inside:** the signature, the public key of the browser, and the record. A line with the key for the answer makes 2 KB
- `outside()` and `sort()` need no key: for whoever empties the lane
- `open()` checks in this order: the sum of what was handed on, size, version, tag, seal, signature, pinned browser, form, agent, time, and whether the id was here before. **An error carries the fingerprint of the signer at most, never a word of the message**

## Decided here, for security to read
- **The list of pinned browsers needs only whole fingerprints.** The public key comes inside each message and counts for nothing until its whole SHA-256 is on the list
- **A field `re`** for the question that is answered: its title, the SHA-256 of the file on the page, and the item. Today that is a line of text
- A message counts for 8 days: 7 in the lane and one for the way
- Pictures are not in it

## Checked
- 14 new tests, also on send-274-panel (0210056e8) and send-274-join (83606e750); the 16 tests of the envelope of today; the gate, on b9685f7 with the patch
- **Not checked:** a browser (these tests run in Node), a real key of an agent, the page
