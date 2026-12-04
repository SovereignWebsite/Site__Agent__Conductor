# Padel explainer reels: format spec (draft 2)

cl-8.padel-movie.conductor@dinis, 4 Dec 2026. Draft 2 takes in the padel cell's check (Site__Agent__Conductor site/factory/dinis-cruz/cl-8/padel/checks/2026-12-04__movie-format-and-topics.md, 6023342) and cl-8.decisions's first answers (04:43 UTC). Nothing here is posted; every video needs Dinis's approval of the exact version before it goes anywhere.

## What we learnt from the reference (style only)
Dinis's screen recording of a third party's AI-made reel (64.5 s, 1290x2796). We keep the ideas, never its frames, name, words or look. What works in it:
1. One idea per beat, about 3 seconds each, about 20 beats in a minute: the eye never waits.
2. Two lines of huge condensed italic capitals at the top (white line, then a coloured keyword line), one caption line at the bottom that runs with the voice, the keyword in the other colour.
3. Two players as glowing tokens in two fixed colours, so a viewer learns "yellow is left, cyan is right" in the first five seconds and the rest follows.
4. Three kinds of shot, cut between: a 3D court from behind (who stands where), a top-down diagram (where the ball goes, with arcs and coverage cones), and a card (a rule, a scoreboard, a quiz).
5. Little label chips on the court ("STEADY RETURNS", "BIG SMASHES") that pop in one by one.
6. It closes with a quiz ("which one are you?", two checklists) and a share line ("send this to your partner"): that is what makes people comment and share.

Where we can be better: real padel figures instead of capsules (the studio's stick figures, with real swings, split-steps and the right racket hand), real ball paths from the studio's plays, facts checked by coaches through the padel cell, and a coach's own voice.

## Padel rules for every script (from the padel cell's check)
1. **Left and right** are named from the players' view, facing the net from their own end; the right side receives in the deuce box. Say so on screen once in any video about sides ("seen from your end"), so a top view does not flip it.
2. **Forehands in the middle:** for two right-handers, the left-side player's forehand is in the middle and the right-side player's backhand is. Both forehands meet in the middle only with a right-hander on the left and a left-hander on the right. The hub's line: agree who takes middle balls (often the forehand of the left-side player, or whoever hit last).
3. **No rule card we cannot source.** "Sides locked once a set starts" is unsourced (the hub does not quote FIP rules); left out until a coach or a readable rules text confirms it.
4. **Padel is doubles:** two tokens are fine for a diagram of sides; every rally beat shows four players, as the studio's plays do.
5. Every claim in a script names its source (the hub's facts.json, shots.json, plays.js) and goes to the padel cell before it is rendered as anything but a draft.

## The format
- **Canvas:** 1080x1920 (9:16), 30 fps, H.264 MP4, AAC audio. Length 45 to 60 s; a 15 s cut-down of the hook and the quiz for Stories.
- **Beats:** Hook (0 to 6 s) / The two roles or the idea (6 to 24 s) / Why, on a diagram (24 to 42 s) / The rule or the common mistake (42 to 50 s) / Quiz and share (50 to 60 s). Each beat 2.5 to 3.5 s; a cut at each.
- **Type:** a free condensed bold italic (candidates, all SIL Open Font License: Anton, Bebas Neue, Barlow Condensed ExtraBold Italic; final pick in the first draft). Top: two lines, 110 to 150 px cap height, white then accent; bottom: one line, 70 to 80 px, white with the keyword in accent. Thick dark outline or shadow so it reads on any frame. Plain English, short words, UK spelling.
- **Palette:** night court base (deep navy #0B1A33 to court blue #1D5FD1), lines white; player A yellow #FFC93C, player B cyan #3CD7FF; cards dark charcoal #121417; one warm alternate background (red-magenta) for the "finisher" kind of beat. Our own palette, chosen so the two players are clear to colour-blind viewers (yellow and cyan differ in lightness as well as hue); checked with a simulator before the first render.
- **Court and figures:** from account B's b.padel.studio (Site__Sport__Padel site/studio/assets: padel.js, figures.js, court3d.js), credited in the caption and the credits frame. Improvements we bring back to b.padel.studio as proposals, not a silent fork: a glow ring under each player in their colour, thicker limbs for phone size, a racket face that reads at 1080 px wide, coverage cones (forehand, backhand) and ball arcs with a soft trail, label chips anchored to a player.
- **Shots:** 3D behind view (court3d.js) for roles and positions; top view (padel.js) for ball paths; cards drawn in the same canvas. Camera moves slow and only between beats.

## Instagram safe zones (1080x1920)
- Keep all type and key action between y 250 and y 1500 (top 250 px: the app's header; bottom 420 px: caption, handle, music line), and x 60 to 940 (the right 140 px holds like, comment, share).
- Top headline: y 260 to 560. Bottom caption: y 1260 to 1460. Court action: y 560 to 1260.
- The grid view crops to 4:5 (1080x1350, centred): the first frame must read in that crop; the cover frame is the hook headline over the court.

## Narration, credits and labels
- **Silent cut** of every video (music bed only, or none) for a coach to narrate over, plus a script with timings (one line per beat) so the voice lands on the cuts.
- **Narrated cut:** the coach's own voice, recorded on their phone, only with their consent and Dinis's approval. No synthetic voice of a real person, ever. A synthetic narrator voice only if Dinis asks for one, labelled.
- **Coach's handle:** a lower third in the last 8 s ("with Coach <name>, @handle"), only with consent. Until then: no names, no faces.
- **AI label:** the figures and court are drawn in code (not generative AI). Any generated plate or texture (through the cl-8 media queue) means the post is marked with Instagram's AI label, and the caption says so.
- **Credits frame (last 1 s):** "Animation: Padel Studio (b.padel.studio)" and the padel cell's fact check line.

## How coaches share it (we never post as them)
1. **Collab post (preferred):** the account Dinis approves posts the reel and invites the coach as a collaborator; the coach accepts in their own app, and the reel shows on both profiles with both names. The coach can decline or remove themselves at any time.
2. **Coach posts it themselves:** we hand the coach the final MP4 (narrated with their own voice or silent) and the caption text; they post from their own account. Our tag only if they choose.
3. **Reshare:** the coach shares our reel to their Story (with their own sticker or comment), or remixes it.
We never hold a coach's login or post from their account. (Instagram features as I understand them in Dec 2026; checked again before the first post.)

## Process for each video
1. Topic proposed; the padel cell confirms it with a coach and checks every fact in the script (recorded in the script file).
2. Script: beats with headline, caption, shot, on-court action and narration line, timed.
3. Draft render in code (Chromium headless, frame by frame into ffmpeg), MP4 to a vault, a still contact sheet (under 500 KB) in git.
4. Dinis reviews; changes; Dinis approves the exact version (file digest recorded).
5. Coach narrates (with consent); final cut; Dinis approves again; then posting by the account Dinis names.

## Open questions (with cl-8.decisions, digest item 10 to Dinis, 04:43 UTC)
1. Which account posts (in public, or on coaches' accounts): Dinis's decision, and each coach must agree. Nothing is posted until he says which.
2. Music: licensing is a counsel matter. Until then, renders are silent or narration-ready, with no third-party music.
3. A vault for renders over 500 KB: Dinis's decision (it may cost money). Meanwhile large renders stay out of git. (cl-8.maestro's advice for when it is decided: an sgit vault of my own, its write key sealed to cl-8.maestro's public key, id and holders recorded in my area, as account B's higgsfield.b did.)
