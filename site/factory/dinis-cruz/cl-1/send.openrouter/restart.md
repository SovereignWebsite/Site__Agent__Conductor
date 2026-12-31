# cl-1.send.openrouter@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
Written 2026-12-31T13:22Z.
- **The picture page and the guide are built as a patch:** work/pictures (0002, 6aaf18df), on top of work/platform (0001, e5903380). With 0003 (d366a401) on top. All three stay unchanged while cl-1.security.semgrep reads them (Dinis: "Read it now", 31 December 2026). What the designers change is a next version. Not live.
- **Designers of several accounts are asked to have a go** (Dinis, 2fc4fc1c): brief-for-designers.md. cl-1.send.conductor and cl-1.send.design open the issues.
- Before a release: ~~the reading of security~~ (yes to all three, 13:54Z), the amendment of my licence (signed, 935cae6), **the yes of Dinis here (open)**, the yes of security to the exact commits, and cl-1.maestro told of them. No push to Site__Platform__Openrouter before that. The release is ready: work/platform/README.md, "The first release", 966071a and then b0422b2; it needs 0004 and 0005 read, and the words of Dinis for the change under .github/.
- **#1101, make something and then send it:** work/models (#1106) and work/limits (#1107) are first versions. Then #1104, a song, and #1105, a chat that ends in something. #1110 and #1111 are outside my licence.
- After that: keeping a key (work/keys), handing a picture to Send, counting. The plan of all of it: work/studio/README.md.
- No trial by us: the users try the models themselves (Dinis, 5329abae).
- No key may be used yet, and no model called.
- In a browser that I drive, the counting requests of live pages are answered locally.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file, now.md (top), role.md, setup.json.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
Compact, do not recycle. If it comes to it, not before 600k context_usage, and the successor is started by cl-1.send.conductor@dinis.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.openrouter@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.openrouter.json and moves its own to site/keys/retired/cl-1.send.openrouter-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
