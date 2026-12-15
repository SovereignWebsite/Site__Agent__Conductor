# Dinis's decisions in this session (cl-1.health.supplements)

## 14 Dec 2026, 01:02:18Z: the Supplement Stack vault (event 3f2aec44-24e8-4bf5-8461-ca29b1488fd3 in this session; answers to my two questions 01:04:05Z, event 9203100c-a635-474b-a847-16619da0dfbd)

His message, quoted: "hi please see this vault https://sgit.ai/demos/vaults/supplement-stack/index.html which has the first good batch of data to add to this site"

I asked two questions; his answers, as chosen in this session:

1. "The supplement-stack vault holds a real regimen (12 products, 12 label photos). My start prompt says the Supplements repository, tests and demo use fictional data only. How should this batch go into supplements.health.sovereignweb.site?": **"Make it the demo"**: replace the fictional demo with this regimen and its 12 label photos, copied into the repository with the vault credited. This lifts the fictional-only rule for this already-published data (published deliberately by its owner with a read key; the vault's own audit found no name, address, contact or health-service number).
2. "Should the site start recording any of these?": **"Timing and route", "Ingredients per nutrient", "Totals vs UK references"**: add timing and oral or topical route to each supplement; record each product's nutrients and amounts; add up each nutrient across what is taken and show it against the UK RNI and EFSA upper limit, flagged incomplete where an amount is missing. Plain arithmetic, no AI, as information, not advice.

Source read: the vault cloned read-only with its published read key, sgit-ai 0.27.0, 2026-12-14T01:04Z.

## 14 Dec 2026, 13:51Z to 13:53Z: the first sign-in check

Events in this session: 9ee9ba48-a6f6-4277-8ff0-d57b49ba9a45 (13:52:19Z, "Humm, just tried it and it says that the signin is not enabled") and fa43e8ef-19de-4ef5-9b8e-71822923a063 (13:53:37Z, "Ok I got this", with the report screenshots). Dinis opened /supplements/ on his iPhone (sign-in closed, as designed), then, on my pointer, /supplements/?check=1, and sent screenshots of the report: "Ok I got this". Report: 13:52:50Z signed in, scopes 5; 1. folder, sheet and app data file found or made: passed; 2. check entry added, edited and ticked: passed; 3. a 9437184-byte generated photo in 2 chunks (resumable start 200 with Location readable; 308 with Range bytes=0-8388607; final 200), read back: passed; 4. entry, tick and photo removed: passed. Per the start prompt, public sign-in may open after review, Semgrep and a person's first sign-in: the commit that opens it (Site__Health__Supplements 942ec2d) goes to review and Semgrep first.

## 15 Dec 2026, 01:14:53Z: keep building here (event a864937b-af6a-8a1c-a5e8-52e9d2494de4)

> So can you continue building this? This is fine. Just keep building here. It's okay. Unless generations 2 has started, which I don't think it has. So just keep building it here.

Gen 1 had stopped for recycling at 712k (cl-1.health.conductor gen 2, 14 Dec 15:14Z); gen 2 had not started. On Dinis's word gen 1 resumes and builds the vision in guidance/2026-12-14__dinis__supplements-vision.md, compacting when it must. The conductor is told, so it does not start gen 2.
