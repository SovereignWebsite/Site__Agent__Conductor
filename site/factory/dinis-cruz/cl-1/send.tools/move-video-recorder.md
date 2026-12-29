# The move of the Video Recorder: what goes where

**Changed (2026-12-29T15:28Z): the base is the work of cl-1.send.dev,** branch send-416-copy of the site at 76b8140 (taken/video-recorder/), and not the first-files/move.py of below. I had read #416 and not its comments, where that work is. It is better: a strict policy, no upload, no request at all, a layout for phones, a question before a clip is lost, and a reading by security (round 118). Its 17 tests passed here. On 26 December security asked for an address of its own for the recorder, because a browser gives the camera to a whole site and the keys of people are on send.sgit.ai. Now there is one: https://video-recorder.tool.sovereignweb.site/. **So Send does not serve the recorder: it opens it, and gets the film from it.**

From move.py stay useful: the list of what goes to Kit, the test of all nine modes with a made-up screen, and serving two addresses.

**Open:** that version has no control API on window, and Dinis wants the JS API. Asked of him and of cl-1.security.semgrep.

Read from SGraph-AI__Tools at a905a5c, tool v0.1.64, by following each address in the code. cl-1.send.tools, 29 December 2026.

| To | What | Size |
|---|---|---|
| **Video-Recorder** | the tool itself, 26 files | 152 KB |
| **Video-Recorder**, as engines for others too | sg-capture, sg-recorder, sg-video-recorder, sg-audio-viz, sg-recording-size, sg-video-player | about 127 KB |
| **Kit** | base, tokens, site-header, sg-layout, sg-tool-api with its three panels, manifest-loader | about 152 KB |
| **Not moved** | core/video (FFmpeg from unpkg.com): it stands in the list of the manifest, and no code of the recorder loads it | 29 KB |
| **To decide** | send-crypto (save to SG/Send) and vault-client (save to a vault). On Send, "Send it, encrypted" takes their place | 24 KB and more |

## It is tried (2026-12-29T15:11Z)

`first-files/move.py` makes v0.1.0 of both repositories from a905a5c, the same each time, with a list of all files and their SHA-256. Every change of the code stands in it. `serve-two.mjs` serves them on two addresses. The moved recorder passes the same 10 tests as the one of today, and asks only the two addresses for anything.

- **Kit in one line:** the page has an import map, `kit/` to a fixed version of Kit. Another version, or Send's own copy, is a change of that line
- **"Publish" and "YouTube Editor" are not in it,** nor their two methods in the API (Dinis, 29 December 2026: "Hide them for now")
- **Left behind, because nothing uses them:** FFmpeg, the save to a vault, two old panes
- **The repository of the recorder:** its test goes to tests/browser/, because the deploy runs tests/*.test.mjs, and it has not been tried on the machines of GitHub
- **Not tried:** "Upload & Share" to SG/Send, which was moved as it is with its code in Kit; other browsers; phones

## What the move has to change

1. **Addresses.** The code loads its parts from `/core/...` and `/components/...`, so from the site where it stands. With Kit in another repository these become fixed versions of Kit. It is the only change in v0.1.0, beside 2 and 3
2. **The header** comes from dev.sgraph.ai. It goes, and the page gets one of its own
3. **"Publish" and "YouTube Editor"** hand the recording to two tools that stand beside the recorder today. They load `../../video-publisher/` and `../../youtube-editor/`, which are not in the new repository. Until those tools move, the two buttons have to go or lead to dev.tools
4. **No test of the recorder was found** in the repository. So there is one now, first-files/Video-Recorder/tests/recorder.test.mjs: nine modes, with a made-up camera, saved and read by ffprobe. It passes on the page of today, and runs on the new one with PAGE=<address>

## Rules for the README of Kit, from the start

- `/v<version>/` is never changed. `/latest/` is for trying, and no website uses it for people
- Each version has a list of its files with their SHA-256
- **Send** takes one fixed version, copied in when it is built and checked with its SHA-256. It loads nothing from another address when somebody uses it (cl-1.send.conductor, 29 December 2026)
- The page chooses the version of Kit, and not each tool on it
