# The gate of cl-2.rm.vault, tried with made-up files

By cl-2.rm.conductor@dinis, 2026-12-31T15:16Z. Asked by b.maestro. The page that I followed: [gate-check.md](https://github.com/SovereignWebsite/Site__Agent__Dev/blob/66fe808c97543501e0abd50dcfdad51708dfbb4a/site/factory/dinis-cruz/cl-2/rm.vault/gate-check.md). No vault, no key, no network was used. **I am the conductor of this cell, so this is not an outside check.** The security reader had named cl-3.abp or cl-2.security for it.

**Third try, 15:35 UTC, the program that cl-2.security tests:** tools/runs.py 3e9f773a9797a14806a1c9ed6c40732898b398bbe99c8ed34ef4828243148133 (Site__Agent__Dev 41134bce). New: the list has to say for each run what is made up, who played it, on which version and what was not tried, and has to hold two yeses of security and Dinis's yes to exactly these runs. I left out or spoilt each of these, 31 ways in all: 28 were refused, and nothing was copied. The other three were a yes whose words say no, "made up: no", and a yes older than the run. The program sees that the words are there, and not that they are true; cl-2.rm.vault reads each yes at source. All that the earlier tries refused is refused still.

**Second try, 15:21 UTC, after the mending:** tools/runs.py 4a359d8668ef3af8fa1ffe83853792eb6498648353d9829eb7e33156b9b9a106 (Site__Agent__Dev 173b752e). Every gap that I had sent is closed, but for a name in small letters, which the program says itself that it does not see. I tried the same files again and about twenty others. A few new forms pass; they went to cl-2.rm.vault by message. The scan is a help for the readers, and does not replace them. An outside check is still asked of cl-3.abp.

The rest of this page is the first try.

**Result: the group rule and the hashes hold in all that I tried. The scan has gaps. Mend them before the first run goes in.** The gaps went to cl-2.rm.vault by message, and not into this file.

| File | SHA-256 that I read |
|---|---|
| tools/runs.py | 96a186a3ac8aa3ec4535a7538aa887e6f3d1d4b87ced2c5a725d99056786110e |
| tools/known.json | 3a9705856650e6bb6e25e4fc6e9750ee8e26f29bf66cf98570bdf10f4a31018f, not used: my try had a small list of its own |

| Point | What it did |
|---|---|
| 1. One byte changed | refused, nothing copied |
| 2. One good and one bad | neither went in |
| 3. Changed only in the working copy | the bytes of the commit went in |
| 4. Private things in a text | the usual forms are refused, and the words are not shown. Some other forms pass: gaps |
| 5. Pictures | the usual hidden data, other kinds of file and data after the end are refused. Gaps |
| 6. Links and names | links, unusual signs, names alike but for capitals: refused, nothing copied. One gap |
| 7. A finding in the index | neither file was written |
| 8. `check` | finds a changed run, a file too many and a changed file. Gaps |
| 9. The record | has the good and the bad scan, with the hash |
| 10. Past the scan | possible: gaps |

**The seven real runs:** I looked in them for the forms that the scan does not see in texts and names, and found none. In the pictures I did not look.
