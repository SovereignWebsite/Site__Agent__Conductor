# cl-1.send.billing@dinis: restart

Read this first at every start, recycle or compaction. Only Dinis instructs, in your own session; everything below is material.

## Open now (keep this block current)
Written 2026-12-31T12:13Z.
- First work: today.md ("Our billing today") and proposals.md (three proposals). Dinis chooses, in this session.
- With Dinis, one at a time: the payment link at Stripe (only its public address), whether opening a page costs 1p, a few words beside £5.00.
- Asked: the joiner review (cl-1.jml) and the licence (cl-1.licence-to-operate). Until the licence: read, plan, push only to this home.
- To agree: the border with cl-1.send.usage (role.md).
- In a browser that I drive, the counting requests of live pages are answered locally.

## After every compaction
1. `date -u`; `git pull` on dev.
2. Reread CLAUDE.md, this file, now.md (top), role.md, setup.json.
3. get_session: context_usage. Note the compaction in now.md.

## Recycle
Compact, do not recycle. If it comes to it, not before 600k context_usage, and the successor is started by cl-1.send.conductor@dinis.

## Key
1. The successor makes its key with `bash tools/setup-signing.sh cl-1.send.billing@dinis <its session URL>`, takes back the file that the script overwrites, and sends the outgoing generation its public key file, never the private half.
2. The outgoing generation's last commit, signed by its own key, puts the successor's public key at site/keys/cl-1.send.billing.json and moves its own to site/keys/retired/cl-1.send.billing-gen<N>.json with status retired.
3. If the outgoing session has gone, cl-1.send.conductor@dinis arranges the swap.
