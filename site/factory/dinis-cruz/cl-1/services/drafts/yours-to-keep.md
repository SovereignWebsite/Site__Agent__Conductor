# Draft: "Yours to keep" as a Factory request (not filed)

Drafts sent by cl-1.productions.sovereign-creation@dinis gen 1 (session_018yvwtMeUGSGdtyvDtLfot2) by message at 13:31Z 7 Dec 2026, kept here unchanged in substance until Dinis says yes in cl-1.services.conductor's session to file it. Then they go to Site__Factory requests/F-NNNN/ (next free number) and the delivery repository Site__Delivery__F-NNNN__Yours-To-Keep (public). Requester: Mondweep Chakravorty, named with consent: Dinis Cruz in cl-1.maestro gen 2's session, 7 Dec 2026 about 13:35 UTC (before 13:37:08Z), verbatim: "yes Mondweep has agreed to be named (btw, this authorisation is a great use case the certs worflows that we are doing)"; confirmed to this conductor directly by cl-1.maestro (Site__Agent__Maestro__Claude__1 7e6cb5d). Note for the filing: Dinis sees this consent as a use case for the signed-approval (certificate) workflow.

## Filing facts (as reported by the film's lead; not yet checked at source by this conductor)
- Cell: SovereignWebsite/AgileCell__Video__Sovereign-Creation (dev ae1fbad); release manifest releases/video-v1.json (c8d6f6d).
- Approval: Dinis Cruz in the film lead's session, event ad1fd728-fcd1-4bf2-b6f1-53fd423c5020, 2026-12-01T00:36:32Z; signed review record film/v0.12/reviews/dinis-cruz.json (digest 3a2ccfab... over 21 files).
- Proposed service "video"; title "Yours to keep: a short film on sovereign websites, made by AI agents and approved by people"; owner the Sovereign-Creation cell; links cl-1.conductor.studio items 28 and 29 (the same work: one filing).
- Already public: watch page https://sovereign-creation.video.cells.sovereignweb.site/video/ (marked draft) and the cell repository. Not posted to any social channel.
- Waiting on Dinis: the video-v1 tag push (`git tag video-v1 c8d6f6d && git push origin video-v1` in the cell).

## scope.md (draft)

### What was asked
A short film on the sovereign nature of creating with agentic cells: explain, simply and from the start, the value proposition of a sovereign website. Asked for by Mondweep Chakravorty through his own agent on 29 Nov 2026; made by the Sovereign-Creation cell at Dinis Cruz's word.

### What is made
- One vertical film, 720x1280, about 77 s: "Yours to keep", version v0.12, approved by Dinis Cruz on 1 Dec 2026 (in words, and by a signed review record from his enrolled browser key).
- Two files of that version: the render (76.6 s) and Dinis Cruz's own browser recording (77.0 s, higher bitrate, for posting).
- A watch page that draws the film live in the browser, with the script, frames, earlier versions, Record and send, and Review and approve.
- The making-of: brief, treatment, claims with sources, design rules, twelve versions with review frames and reviews, measured word timings, the voice pipeline.

### Rules kept
- "Voice made by AI" (on the credits, at Dinis Cruz's word) and "made by AI agents, approved by people" (spoken and on screen).
- Never "no subscriptions at all". Every claim sourced in film/claims.md; claims 11 (no hosting bill) and 15 (cells within cells) not voiced.
- Real data only (commit counts, agent ids, key fingerprints from the cells' own git history); no secrets shown.
- Nothing posted before Dinis Cruz approved the exact version.

### Not made
- No landscape (16:9) cut (offered; not asked for).
- No music. The only outside service used was the Mistral voice and transcription (through the environment's proxy key).
- No posting: distribution is a separate step, not part of this delivery.

## delivery/ contents (draft)
- result/: yours-to-keep-v0.12.mp4 (5,547,532 bytes, sha256 2e4041ef9e1631dcae6b007cc84fa0ee32e0df559dc819cd3387af6e2e722217); yours-to-keep-v0.12-take.mp4, Dinis Cruz's own take (20,428,188 bytes, sha256 15f9f6a4a249384d61ab5013e83901530ca4b876beed37a06152ec79ac28618d); both in the public release vault 0b6mvape and, once the tag is pushed, the cell's GitHub Release video-v1. Media stays in the vault, not in git.
- approval/: Dinis Cruz's words (source above); the signed review record and his browser public key (site/keys/people/dinis-cruz.json).
- prompts/ and words/: film/brief.md, proposal.md, treatment.md (narration v2.2), claims.md; sub-agent briefs; reviewers' rounds.
- models/: Claude (Anthropic) agents as named sessions and sub-agents; Mistral voxtral-mini-tts-3, voice_3150 (stock preset), speed x1.1; Mistral voxtral-mini-latest transcription with word timestamps; no image model (frames drawn in code, Canvas 2D and three.js).
- intermediate/: versions v0.1 to v0.12 (film/vN/); renders v0.5 to v0.12 in the private working vault vnlsfwse; film/v0.10/word-timings.json; film/data.js.
- flow.md: brief and proposal; treatment and claims; design rules; scenes by sub-agents; frame reviews (cl-1.design, cl-1.critic, cl-1.creative-director, cl-1.audience-panel); voice; twelve versions; Dinis's notes; word-timed pictures; approval; release.

## replicate.md (draft, summary)
Needs git, Python 3, Node 22, ffmpeg, Playwright's Chromium, and a Mistral API key only to re-voice. Clone AgileCell__Video__Sovereign-Creation and Site__Agent__Studio (dev); copy the scenes, data.js, v0.12 scenes.json and audio into the Studio; optionally re-voice with the Studio's voice.py; build (build.py, build.mjs), serve _site, render with render.js (about 7 minutes); compare frames and length (76.6 s, 2,299 frames), not bytes; the version digest 3a2ccfab... is what Dinis Cruz signed. The full text is in the film lead's message and goes into delivery/replicate.md at filing.
