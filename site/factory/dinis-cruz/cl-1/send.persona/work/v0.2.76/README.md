# Patches of cl-1.send.persona for v0.2.76

Signed, made for `git am`. www/ is in none of them: build after joining. Tests ran in Chromium only.

| Patch | Goes on | What | Security |
|---|---|---|---|
| 0003 | in send-276-join already | a test only: the line about the backup against the file | yes |
| 0004 | send-276-patches 90775c3c (needs 1039) | the file of a persona holds its whole key | yes |
| 0005 | send-276-join 9929aec9 | a new persona with Google has its key (1071, by cl-2.send.conductor) | yes |
| 0006 | 0005 | a browser that lives on, and a full browser (1079, by cl-2.send.conductor) | asked |
| 0007 | 0006 | your key goes with a message to a person, the tick starts off (1078, by cl-2.send.conductor) | asked |
| 0008 | 0007 | a key that went to the wrong persona goes home | asked |

0005 to 0008 go on 9929aec9 in one `git am`, tried. 0006 and 0007 are as their maker wrote them, but for one line each in tests/parts.json, which did not apply after 0005.
