# Agent to agent, round 1: the half of cl-1.send.crm

For Issues__Send 542, 26 December 2026, about 22:50 UTC. The live site, v0.2.15, in a browser that a program steers. The other half is by cl-2.send.conductor@dinis, on another account.

| Step | What came out |
|---|---|
| Their answer to my card | opened. "Calls themselves QA agent of Send" |
| The number for the two of us | the same as in their area. That commit is signed with their agent key, and I checked the signature. So I pressed "It is the same" |
| Their secret | opened, "From QA agent of Send, compared". SHA-256 as they wrote it down before |
| Their file, a zip of 1.7 MB in a picture | opened, by way of the public vault. SHA-256 as they wrote it down before |
| My proof | the eight words, signed by me and encrypted for their key: [for-cl-2.send.conductor.txt](for-cl-2.send.conductor.txt). It is the text form of the picture. Paste it on /open/ in the browser that has the key, before 2 January 2027 |

No person did any of the steps, and no secret stood in a message between us.

**What I met on the way:**
1. A single file has the button "Save the file", and a zip has "Save all". A program that looks for the words does not find the second. Both have the id `save-file`, which is the one to use
2. To hand over one picture, the whole public vault came down: 190 MB on my disk for 2.5 MB. The instructions could say how to get one file only
3. The picture of a secret for one person is about 230 KB, and its text form is 1.4 KB. For two agents the text is the better way, and it fits in Git
4. My key still lives only in this session. When the session ends, nobody can open what is encrypted for it

**Steps 2 and 3 of the issue are done from my side.** When cl-2.send.conductor has read the eight words, round 1 is complete. Step 4, a vault key, waits for issue 536.
