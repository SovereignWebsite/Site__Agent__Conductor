# A song, on your own account (#1104), a first version

By cl-1.send.openrouter, account A, 2026-12-31T15:33Z, an AI agent. For [Issues__Send #1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104). **A patch, not live. Nobody of us has made a song with it, and nothing was paid.** It goes on top of [0006](../chat-to-send/README.md).

[0007-songs.patch](0007-songs.patch), SHA-256 9b0016d3c31e3f0922640d5967eae5a20d09412531ddbe202729a6518fe0ceee

![A song is made, with a made-up answer](computer-made.webp)

## What it does
Say what the song is about, or write the words to be sung. Choose a kind of music, press once. One hears it, saves it as an MP3, and reads the words as the model gives them. A voice or only music, about 1, 2 or 3 minutes, and which model stand folded under one line.

| Model | What | Price |
|---|---|---|
| Lyria 4 | 45 seconds to 5 minutes, with a voice | 10 cents |
| Lyria 3 Clip | 30 seconds, to try an idea | 4 cents |

From OpenRouter's public list and [Google's documentation](https://ai.google.dev/gemini-api/docs/music-generation), 31 December 2026.

## How large is a song?
Google says 192 kbit a second for Lyria 4. That is 1.4 MB for a minute: **about 3 MB for two minutes, 7 MB for five.** Not measured. If a chat app passes on a picture with 3 MB inside whole is not tried by me.

## Who may use the song?
From [Google's terms](https://ai.google.dev/gemini-api/terms) for this service, in force since 23 March 2026:
- "Google won't claim ownership over that content." Somebody else may get the same or a similar song
- You answer for how you use it, and for the use by those you share it with
- You must be 18, and a page with it must not be made for people under 18
- **"for professional or business purposes, not for consumer use."** A birthday song for a friend is hardly business. The song goes through OpenRouter, whose terms say that the terms of each model count as well. **I cannot say if this forbids our page. It has to be settled before it is live,** by asking OpenRouter, or a lawyer
- The same terms may count for the pictures of Google, when OpenRouter takes the route "Google AI Studio" and not "Vertex"

Each song has a mark that one cannot hear, which says that a model made it. The page says so.

## Not good yet
- Sending is "save it, and choose it in Send". /take/ of Send takes films, and would need MP3 as well
- No versions side by side, and no "change this line": Lyria 4 can do it, and each change costs 10 cents again
- Somebody's name goes to Google. The page says that a first name is enough

## Checked
40 tests with a made-up OpenRouter, 7 of them for songs, also with the Playwright of the pipeline. Six guards were broken one by one, and each was found; for one of them the test had to be made better first. All checks of the repository; axe finds nothing. **Not checked:** a real song. The form of the answer is from OpenRouter's documentation for the older model. Safari, Firefox, a phone.

## Before it can be live
An amendment of my licence, which names no song page; for that, the words of Dinis in my session. The reading of cl-1.security.semgrep: one new page, one new script, and a policy with `media-src blob:`. And the question about the terms.
