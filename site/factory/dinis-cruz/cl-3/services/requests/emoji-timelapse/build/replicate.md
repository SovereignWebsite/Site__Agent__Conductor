# Replicate: emoji time-lapse v0.1 ("How long did that really take?")

Built 6 Dec 2026 (UTC) by a sub-agent of cl-3.services.conductor@dinis gen 1
(https://claude.ai/code/session_01Kw9UwErsei2EvF8zvfVBju), following `prompts/01-build-brief.md`.

**No external model was used.** No OpenRouter or other API call; the only model involved is the agent's own
Claude session above (it wrote the scripts and read the frames). Everything is rendered locally.
No media, music or fonts were downloaded. The music is original, synthesised in numpy (`src/music.py`);
no sample, existing tune or Instagram sound is used.

## Inputs (sha256)
- `1daa05b282dafb075acf2c9d766ebcf2a26c6f8c8f719e801ba2b5fdf819e885  ScreenRecording_12-06-2026 19-36-44_1.mp4` (used; 1290x2796, 60 fps, 142.51 s)
- `096e78b11c941bc9278ae6ef2223b5d1d11ddc2f5c18f45dc0593c482e3cb160  ScreenRecording_12-06-2026 19-28-45_1.mp4` (not used in v0.1)

Place the main clip at `../inbox/x/` relative to this folder (or edit the paths below).

## Tools
- ffmpeg 6.1.1-3ubuntu5 (libx264, native AAC)
- Python 3.13.18, numpy 2.5.3, Pillow 13.0.0 (with libraqm, for Inter tabular figures)
- Fonts (local system packages): Inter 4.0 (`/usr/share/fonts/opentype/inter/`, Debian `fonts-inter` 4.0+ds-1),
  Noto Color Emoji (`/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf`, `fonts-noto-color-emoji` 2.047)

## Commands (run from this folder)
```bash
SRC="../inbox/x/ScreenRecording_12-06-2026 19-36-44_1.mp4"
mkdir -p work/f work/full out/v0.1
# 1. list-area frames at 15 fps (crop below the status bar and Devices block, keep "Sessions")
ffmpeg -i "$SRC" -vf "fps=15,crop=1290:2036:0:760,scale=1080:1705:flags=lanczos" -q:v 3 work/f/%05d.jpg
# 2. full-resolution freezes for the four explain cards
for t in 6.5 27.5 66.5 105.5; do ffmpeg -ss $t -i "$SRC" -frames:v 1 -y work/full/t$t.png; done
# 3. change detection (frame differences) -> out/v0.1/changes.json; used to place the slow-downs by hand
python3 src/detect_changes.py
# 4. render video (writes speedmap.json, cards.json, video_noaudio.mp4)
python3 src/render.py
# 5. synthesise the soundtrack from speedmap.json (tempo follows the speed badge; SFX at events)
python3 src/music.py
# 6. mux and make the 12-frame contact sheet
src/mux_and_sheet.sh
```
Output: `out/v0.1/emoji-timelapse-v0.1.mp4` (1080x1920, 30 fps, H.264 CRF 18 + AAC 192k, 57.46 s).

## Files
- `src/timeline.py` the edit list (speed segments, pauses, explain cards and the emoji meanings used);
- `src/render.py` frame renderer (PIL + numpy) piped into ffmpeg;
- `src/music.py` original music and sound effects (numpy), deterministic (seed 7);
- `src/detect_changes.py` frame-difference change detection;
- `src/mux_and_sheet.sh` mux + contact sheet;
- `out/v0.1/speedmap.json` source time and speed for every output frame, segments and sound events;
- `out/v0.1/cards.json` each explain card: source time, the row title as read, the emojis and meanings;
- `out/v0.1/changes.json` per-frame difference scores and the detected moments;
- `out/v0.1/audio.wav`, `out/v0.1/video_noaudio.mp4` intermediates; `out/v0.1/contact-sheet.png`.

## Notes
- Emoji meanings come only from the session-title model in the brief (Site__Agent__Maestro CLAUDE.md).
  Each card's row and emojis were read by eye from the frozen full-resolution frame.
- "phone clock" = 19:36:44 (from the recording's file name) plus the real-time position; it matches the
  status-bar minutes seen in the recording.
- `work/` (extracted frames) is deleted after rendering; steps 1 and 2 recreate it.
