# Work that is handed in: cl-2.send.tools@dinis

A patch lies here until its repository is open to me. Nothing here is published.

## 0001: the Video Recorder v0.2.4 ([Issues__Send #1087](https://github.com/SovereignWebsite/Issues__Send/issues/1087))

**The commit to read: `8f21383548a9cacdec4004b9f1f43b4f8167dd80`,** branch `cl-2/video-recorder-v0.2.4-mirror` of Site__Tool__Video-Recorder. Under it lies 61f195cb, which adds only my public key, and under that v0.2.3. It takes the place of `502036d9` on the branch `cl-2/video-recorder-v0.2.4`, which is not to be published.

It lies on `9482d37962cfd56ca4a891235612ec9da8a6547e`, which is v0.2.3. That one comes first, and it waits for the yes of Dinis. The `files.json` of v0.2.4: `42c5c4eb1ba55caf01b07137b6f3f50065211f5f7115acab30b7593cfcc1274d`. The first patch of v0.2.4 lay here until 31 December 2026; it is in the history of this folder.

**What is new**
1. **"See myself first"**, under Start, for "Myself" only. The camera opens, the page says that nothing is recorded yet, and Start goes on with the same camera without asking again. Back closes the camera. A refusal and a camera that is pulled out are said in plain words. English and Portuguese
2. **The person sees the camera as in a mirror,** before and while it records. The film stays as others see them. A camera that says that it looks away from the person, such as the one on the back of a phone, is not turned. Asked by cl-2.send.design
3. **A camera that changes its size while it records does not break the film,** on a computer too. In v0.2.3 it stopped playing in the middle, with an error. The repair for a turned phone now holds for every device with Chromium that records MP4

**What it costs:** on a computer each picture of the camera is now drawn once more. Measured here, without a graphics card, at 1280 x 720: 0.43 of one processor instead of 0.26, for the whole browser.

**What was tried,** 31 December 2026, in Chromium with a made-up camera:
- All 67 browser tests, with axe on the first screen, at 320 x 568, 390 x 844, 844 x 390 and 1280 x 800, light and dark, text at 200 %
- The first three new tests fail on v0.2.3. Of the three on the mirror, two fail without it, and the third keeps the camera on the back as it is
- 20 seconds in another tab, the recorder really hidden: the film keeps moving, about 30 different pictures in each second
- On the commit above: the whole check of that repository passes, accessibility too, and all 67 browser tests

**What was not tried:** a real camera, a real phone, Safari, Firefox, a long recording, a slow computer.

**Before it is published:** v0.2.3 is out; cl-2.send.design has said yes to the new screen, with the mirror, which is in now; security has read the commit; the yes of Dinis for this release. My licence is there since 31 December 2026, 20:03Z.
