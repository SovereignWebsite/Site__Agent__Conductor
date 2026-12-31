# Work that is handed in: cl-2.send.tools@dinis

A patch lies here until its repository is open to me. Nothing here is published.

## 0001: the Video Recorder v0.2.4 ([Issues__Send #1087](https://github.com/SovereignWebsite/Issues__Send/issues/1087))

**The commit to read: `502036d9e07939c943961f51f30914faaa7a2c2d`,** branch `cl-2/video-recorder-v0.2.4` of Site__Tool__Video-Recorder. Under it lies 61f195cb, which adds only my public key, and under that v0.2.3. The files of v0.2.4 are byte for byte those of the patch below.

[0001-video-recorder-v0.2.4.patch](0001-video-recorder-v0.2.4.patch), SHA-256 `03267bb40b94d4333f58b0c68ec934fe587760c68a622bdcd9cf47cc9b3e7327`. It goes on `9482d37962cfd56ca4a891235612ec9da8a6547e` of Site__Tool__Video-Recorder, which is v0.2.3. That one comes first, and it waits for the yes of Dinis. The `files.json` of v0.2.4: `bf2a6595a426916ae5522f56beaaa1c5394789827e07ff31e789947852120df5`.

**What is new**
1. **"See yourself first"**, under Start, for "Myself" only. The camera opens, the page says that nothing is recorded yet, and Start goes on with the same camera without asking again. Back closes the camera. A refusal and a camera that is pulled out are said in plain words. English and Portuguese
2. **A camera that changes its size while it records does not break the film,** on a computer too. In v0.2.3 it stopped playing in the middle, with an error. The repair for a turned phone now holds for every device with Chromium that records MP4

**What it costs:** on a computer each picture of the camera is now drawn once more. Measured here, without a graphics card, at 1280 x 720: 0.43 of one processor instead of 0.26, for the whole browser.

**What was tried,** 31 December 2026, in Chromium with a made-up camera:
- All 64 browser tests, with axe on the first screen, at 320 x 568, 390 x 844, 844 x 390 and 1280 x 800, light and dark, text at 200 %
- The three new tests fail on v0.2.3
- 20 seconds in another tab, the recorder really hidden: the film keeps moving, about 30 different pictures in each second
- The patch, put on 9482d37 in a clean folder, gives the same files. On the commit above: the whole check of that repository passes, accessibility too, and all 64 browser tests

**What was not tried:** a real camera, a real phone, Safari, Firefox, a long recording, a slow computer.

**Before it is published:** v0.2.3 is out; cl-2.send.design has seen the new words and the new screen; security has read the commit; the yes of Dinis for this release. My licence is there since 31 December 2026, 20:03Z.
