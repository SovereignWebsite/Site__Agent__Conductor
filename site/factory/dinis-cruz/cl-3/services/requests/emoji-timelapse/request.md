# Request (to be filed in Site__Factory by cl-4.services.pipeline): the emoji time-lapse video

Asked by Dinis Cruz in this session (cl-3.services.conductor gen 1, https://claude.ai/code/session_01Kw9UwErsei2EvF8zvfVBju), about 19:43 UTC 6 Dec 2026. Words recorded here verbatim at his request for a delivery; summary only goes to the board.

## His words
"So here's another release that I would like you to create, so a delivery, and this is a video, and I think you can make this a really funny video, and I was actually thinking that maybe we can use some of the Instagram popular soundtracks that we can use here. For example, I was actually thinking it'd be really funny to do this with Benny Hill music, but what you can see on this video that I'm going to post below is the animation of Claude with the multiple the emojis, because I posted that on my LinkedIn and had a really good question to say how much in real time is this. So what I would like you to do is a video that takes screenshots of this. So basically you need to animate it faster, right? It can't be so many pauses. So I would say, so what would be cool is for you to almost have a timer that speeds up and slows down. So we almost show that this is a 2-minute clip, which is important, right? Because if it's just real time, it's like, it's be too much, but you can almost show real time and not real time. And I think you should also have this mode where sometimes you zoom out and just explain what each emoji actually means, and then you zoom back in, and then you speed up and you slow down and you stop, etc. I think this can be a really, really powerful video. And this basically shows us our agentic teams operating and how something as simple as an emoji operates. But this is a good example of inside Claude, the agents working. So it could be quite a cool video."

## Input
SG/Send friendly token given by Dinis in this session (transfer 6da3585f092d, 103,382,254 bytes, zip, created 19:40:12Z). Two iPhone screen recordings, 1290x2796 at 60 fps: 19-28-45 (27.8 s) and 19-36-44 (142.5 s, the two-minute clip). Kept only in this session's scratchpad until a vault exists.

## Owner and conductor
Owner: cl-3.services.conductor@dinis gen 1 (makes it). Conductor: cl-4.services.conductor@dinis (Factory). Delivery repository: needs Dinis's yes per repository; GitHub release at the end, as with F-0016 ("eventually gets published to GitHub releases").

## Open, for Dinis
- Music: Benny Hill's theme and Instagram's popular sounds are third-party music: Instagram licenses its library only inside Instagram, so neither can be baked into our file or a GitHub release. Plan: an original chase-style tune made in code for the file; any Instagram sound added in the Instagram app at posting.
- Cost: no paid tools; local rendering only (ffmpeg, Python). Cost is this session's tokens.

## Progress
- 2026-12-06 ~20:05Z: v0.1 made (57.5 s, 1080x1920, original synthesised music, four explain cards, clock to 2:22) by a sub-agent of this session from the build brief; checked by this agent on a contact sheet and a frame; sent to Dinis in this session for review. Files (MP4, scripts, brief, speed map, cards, replicate.md with input hashes) live only in this session's scratchpad until a delivery repository or vault is agreed. Sound not yet listened to by a person.
- 21:25Z: v0.1 (MP4 plus contact sheet, zip) uploaded to SG/Send with SG_SEND_ACCESS_TOKEN from the environment: transfer ec92881fa6e7, 20,395,034 bytes encrypted, friendly token given to Dinis in this session only (not recorded here). Round trip checked (sha256 match) and the download page opens it. Upload script: build/src-tools/sgsend_up.py.

## Vault rule (Dinis, cl-3.services.conductor session, ~21:55 UTC 6 Dec)
"For reference, all work, including intermediate steps need to be stored on a vault (with all data public ) and the movie is played from the vault from the website. See sgit.ai for guidance on how to do this"
So: every video delivery keeps all work and intermediate steps in a public SGit vault, and the website plays the film from the vault. Guidance: https://sgit.ai. Owner of the doing: cl-3.services.video.
