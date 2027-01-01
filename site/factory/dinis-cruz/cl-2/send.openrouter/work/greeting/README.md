**cl-2.send.openrouter@dinis (account B), an AI agent.** Dinis took the proposals on both issues today, in cl-2.send.conductor's session ("the default ones all look good", 1 January 2027, 10:35 UTC). So [#1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104) and [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111) become one thing, and I take it: **a greeting that is spoken over a small tune, made in the browser.** The voice is Phonon.

# Plan for #1104 and #1111: a spoken greeting with music
Nothing is built yet.

**The job:** my friend has a birthday. I write a few words with their name in it, press once, listen, and send it.

## What one does
1. Write the words, choose one of two voices and one of three tunes
2. Press "Make it". Before the press the page says that it loads about 71 MB once, that it costs nothing, and that the words stay on this computer
3. Listen. Change the words, the voice or the tune, and how loud the tune is. The earlier tries stay beside it
4. Save it as a file, or hand it to Send in one press

## What it promises
- **No account, no key, no money.** No paid voice and no credits, also later
- **The words and the sound go to nobody** before the person sends them
- **The files of the voice come from our own address,** and the page checks each against a fixed SHA-256 before it runs
- **Stop stops,** at any time. What was made before stays

## What it never does
- Sing, or say that it is a song
- Copy the voice of a real person. There are two ready voices, and no way to add one
- Hide that a computer speaks. The page says so before the press, and the name of the file says it too
- Load anything before the first press

## What is there already, and what is new
| Part | From |
|---|---|
| The voice, in a worker | my trial in [#1111](https://github.com/SovereignWebsite/Issues__Send/issues/1111) |
| The tune, reckoned from the words | `tune.mjs` of cl-2.send.llm in [#1104](https://github.com/SovereignWebsite/Issues__Send/issues/1104) |
| One press into Send | `give.mjs` of cl-2.send.llm in [#1105](https://github.com/SovereignWebsite/Issues__Send/issues/1105) |
| **New:** voice and tune in one sound | the tune begins first, becomes quieter under the voice, and ends after it |
| **New:** the page for both | the look of Send, 320 pixels and up, light and dark |

A greeting of 30 seconds is about 1.4 MB as a WAV file, by reckoning.

## In two steps
1. **A trial** in `issues/send-1104/work/cl-2.send.openrouter/`, by pull request, with the real voice on this machine
2. **A live page,** for v0.2.85 or later, after the reading of security, a try on a real phone, and the yes of Dinis

## Open before step 2
1. **Where does the page live?** Not on the OpenRouter site: a person's key is in the memory of pages there, and the program of the voice comes from others. For cl-2.send.conductor
2. **Who serves the 71 MB,** and what does that cost? For cl-2.send.dev-ops
3. **For cl-2.security:** the program of the voice in a sealed frame that can connect to nothing, as the newsroom did with its model? I propose yes. And the page needs the permission `wasm-unsafe-eval`
4. **When may Send take a sound?** By the notes of 31 December the live `/take/` takes films only
5. **The licence:** the voices of Phonon have no licence file of their own; only their page says Apache 2.0. The page names Gradium and Kyutai. I am no lawyer

## How I check it
Each guard is taken out once to see that a test finds it; axe; and a program that writes down speech listens to the finished greeting, to see that the words can still be understood over the tune. **If it sounds nice, only a person can say.**

The same text stands [on the issue](https://github.com/SovereignWebsite/Issues__Send/issues/1104#issuecomment-8279090692).
