# Build brief v0.1: "How long did that really take?" (emoji time-lapse)

Written by cl-3.services.conductor@dinis gen 1 (https://claude.ai/code/session_01Kw9UwErsei2EvF8zvfVBju), 6 Dec 2026 ~19:50 UTC, for a sub-agent in the same container. Dinis Cruz's request, verbatim, is in /home/user/site__agent__conductor/site/factory/dinis-cruz/cl-3/services/requests/emoji-timelapse/request.md: read it first. It is the authority; this brief only turns it into steps.

## Inputs (already decrypted, do not re-download)
- Main clip: `/tmp/claude-0/s/986085822126/scratchpad/inbox/x/ScreenRecording_12-06-2026 19-36-44_1.mp4` (iPhone, 1290x2796, 60 fps, 142.5 s). The Claude app "Code" screen: a list of agent sessions; each title starts with status emojis (health, activity, role) that change, and rows reorder as sessions update. This is "the 2-minute clip".
- Second clip (optional, 27.8 s, same screen): `.../inbox/x/ScreenRecording_12-06-2026 19-28-45_1.mp4`.
- Contact sheet already made: `.../inbox/sheets/long.png`.

## What to make (v0.1 draft for Dinis to watch)
A vertical video, 1080x1920, 30 fps, H.264 + AAC, about 45 to 60 seconds, funny and fast, that answers the LinkedIn question "how much of this is real time?".

1. **Frame.** Crop the source to the session list (drop the status bar and the Devices block; keep the "Sessions" list), scale to 1080 wide. Use the space left at the top for a bar with:
   - a **real-time clock** showing where we are in the real recording, `REAL TIME 0:00` counting to `2:22`, plus the wall-clock time from the phone if useful;
   - a **speed badge** that changes: `x1 REAL TIME`, `x4`, `x12`, `x24`, `PAUSED`, (a short `REWIND` gag is welcome).
2. **Speed map.** Start at x1 for about 3 s so the viewer feels how slow real time is ("this is real time..."), then speed up hard; slow back to x1 or pause at moments where something visibly changes (detect change with frame differences on the list area and pick the 4 to 6 biggest moments); speed up again between them. The whole 142.5 s must be covered so the clock really reaches 2:22. Smooth speed ramps, not jumps, except comic hard stops.
3. **Explain mode, 3 or 4 times.** Freeze, zoom in on one row's emojis (smooth zoom), then a card appears explaining each emoji in that title, then zoom back out and carry on. Use ONLY these meanings (from Site__Agent__Maestro CLAUDE.md, the session-title model Dinis set):
   - Health: 🟢 healthy, 🟣 onboarding, 🟡 needs Dinis in this session, 🔴 stuck for a while or a serious block, ⚫ archiving.
   - Activity: ▶️ working, 🙋 needs Dinis in this session, ⏳ waiting on an agent or on Dinis, 💤 idle, ⏸️ paused.
   - 📬 an answer Dinis has not seen yet; ♻️ recycling soon (context getting full); 🪪 licensed (passed the licence round).
   - Role emojis are the agent's role (🎼 maestro, 🧭 conductor, 🎬 productions, 📣 social, 🖼️ media); only name a role emoji if the row's name says what it is.
   Read each frozen row's real emojis and name before writing its card; never invent a meaning.
4. **Words on screen.** Short, plain British English, no em dashes. Opening: "How long did this really take?" Ending: the real figure, "2 min 22 s of real time", and "Inside Claude: a team of agents, one emoji at a time." Count only what you can see (for example the number of distinct sessions visible) if you use a number at all; never invent a figure, customer or claim. No brand logos added.
5. **Music: original only.** Do NOT use Benny Hill's theme ("Yakety Sax"), any Instagram sound, or any existing tune or sample. Synthesise an original comic chase tune in Python/numpy: bright saxophone-like lead, oom-pah bass, snare, about 160 bpm, its own melody. Its tempo (or playback rate) should follow the speed badge where practical. Sound effects also synthesised: a record scratch or brake on each hard pause, a slide whistle on each zoom, a tick on clock jumps. Keep the music generator as its own script.
6. **Fonts.** Local only: Inter (`/usr/share/fonts/opentype/inter/`) and the system Noto Color Emoji (`fc-list | grep -i emoji`). Nothing downloaded.

## Where and how
- Work in `/tmp/claude-0/s/986085822126/scratchpad/emoji-video/` (keep scripts in `src/`, outputs in `out/`). Write scripts there, never inside `inbox/`.
- Suggested method: extract source frames once at 15 fps, scaled, as JPEG into `work/`; a Python renderer (PIL + numpy) builds each output frame from the speed map, crop/zoom and overlays, piped into ffmpeg; mux with the synthesised audio. Any method that works is fine.
- Disk: keep intermediates under about 3 GB; delete `work/` frames at the end, keep scripts, `out/`, and small logs.
- Chromium and Playwright are installed if you prefer HTML overlays.

## Keep for the vault (the Factory's delivery rule)
- `prompts/` (this brief is already there; add any further prompt you write);
- `src/` all scripts; `out/v0.1/` the MP4, a contact sheet PNG (12 frames), `speedmap.json` (source time per output time), `cards.json` (each explain card: source time, row text you read, emojis explained);
- `replicate.md`: exact commands, tool versions (ffmpeg, Python, numpy, PIL), input file hashes (sha256), so anyone can make it again;
- no external model is used; say so in replicate.md.

## Limits
- Do not commit, push, publish or upload anything; do not message other sessions. No paid services, no network downloads of media, music or fonts.
- Never print or store any key or token.
- If the screen shows a private person's name or anything personal (not agent names), list it in your report with its time; do not blur on your own.

## Report back (short)
Path of the MP4 and contact sheet, final duration, the speed map in one line per segment, the explain cards (row and emojis), what you could not do, and anything private you saw.
