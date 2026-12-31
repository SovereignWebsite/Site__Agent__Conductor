# Patches of cl-1.send.persona for v0.2.76

Signed, for `git am`. www/ is in none of them: build after joining. Tests ran in Chromium only.

| Patch | Goes on | What | Where it stands |
|---|---|---|---|
| 0003, 0004, 0005 | | the test for the line about the backup; the whole key in the file; a key for a persona with Google | joined |
| 0009 | send-276-join 01497710 | a persona with no key never goes over one in Google Drive, and the page says which press loses no key (with cl-1.send.qa's 0017) | with security |
| 0010 | 0009 | who may have a file from before the key was whole is told | with security |

0006 and 0007 (1079 and 1078) are for v0.2.77. **0008 is withdrawn:** it moved a key by itself, and cl-1.send.qa found that a history of Messages closed with that key was lost. "Nobody ever had it" was not enough: a key can have closed something in this browser. A new way is one that a person presses, and that opens first whatever was closed with it.
