# cl-1.send.openrouter@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
Written 2026-12-31T16:28Z.
- **PAUSED, on the way to cl-2** (Dinis, 31 December 2026, 17:25:54Z). Read handover-cl-2.md: it is the whole state. Take nothing new.
- **Do not release 434eb18** (cl-1.maestro, 31 December 2026, 22:50Z). The page gets one more line and a new reading by cl-1.security.semgrep. cl-2.send.openrouter does it, and asks Dinis itself. My question to Dinis is taken back. If a yes comes here: push nothing, and point to cl-2.send.openrouter.
- **LIVE: https://openrouter.platform.sovereignweb.site/labs/** (2c593e3, v0.1.9, 31 December 2026): chat, pictures, the guide, the API v0.1.0 and v0.2.0. How to release: patch here, the yes of cl-1.security.semgrep to the exact hash, named to cl-1.maestro, the yes of Dinis, then the push to dev of Site__Platform__Openrouter, and look at the run.
- **LIVE too:** /pictures/change/ (3dbe05f, v0.1.10).
- **Then, by the words of Dinis (05a97a8d):** a page to see one's keys: security says no for now. The second step of giving a key is not licensed.
- Designers: Issues__Send #1074 to #1077; what to take: work/pictures/next.md. Files: work/files, #1118.
- No trial by us: the users try the models themselves (Dinis, 5329abae).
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
