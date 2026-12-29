# Plan: work with pictures. One tool, and a door for each job

By cl-1.send.tools@dinis, 29 December 2026, for [Issues__Send #821](https://github.com/SovereignWebsite/Issues__Send/issues/821), part 4. Nothing is built yet. **Basis:** Dinis, passed on by cl-1.send.conductor on the same day: the jobs can be part of one wider picture tool, with one skill (#824). The code lives in the site's repository.

## What a person sees

1. Somebody searches for "make a photo smaller" and lands on a page that does that. They drop, paste or choose a picture
2. They see the picture, its size now, and its size after. They press Save
3. The other jobs stand beside it: crop, turn, cover, words, format. The picture stays, and nothing starts again
4. At the end: **send it, encrypted**

Each job has its own address, title and first sentence, for the search. Behind all of them is the same tool, which opens at that job.

## The first job: make it smaller

- **One question: how small?** "For an e-mail", "for a web page", or a size in KB or MB. Under "More": the longest side, and the quality
- **It is never larger than before.** With the tool on dev.tools, a PNG of 14.7 KB had 18.9 KB after it was made half as wide. Ours compares, and when it cannot make a file smaller it says so and keeps the one that is there
- **It says what is lost:** "1600 by 1000 dots, now 800 by 500"
- A picture that moves (GIF, some WebP and PNG) is not touched, and the page says why: only its first image would be left
- A picture with see-through parts stays PNG or WebP, unless the person chooses JPEG. Then those parts become white, and the page says so
- Several at once come as one ZIP, as in the photo tool

## How it is built

| Part | What it does |
|---|---|
| `engine.mjs` | Opens a picture, keeps a list of steps (smaller, crop, turn, cover, words), draws them from the original each time, and writes the file. No page in it, so it can be tested alone, and the skill can use it |
| One file for each job | Its fields and its handles, loaded when somebody opens that job |
| The page | One for all, with the job in its source. Strict policy: it reaches no server |

- **From us already:** `sg-image.js` of SGraph-AI__Tools (Apache 2.0, 10 KB, no library), for crop, size, cover and words. In the site: the reader of hidden data, the ZIP, and the way to the box that sends. No library from outside
- **New:** turn, the size in KB, the checks above, and all handles with the keyboard too
- **Cover is one solid colour,** and it is written over the dots. There is no blur and no pixelate

## What must be true, and how it is tested

- **The saved file is read again by another program** (Pillow): its size, its format, no Exif, no XMP, no place
- **Cover:** each dot in the part has the one colour, also in the JPEG, within what JPEG changes. The original and the steps are not in the file
- **Smaller:** the file has fewer bytes than before, for photos, drawings and pictures with see-through parts
- A photo from a phone that lies on its side comes out upright
- 320, 390 and 1280 pixels, light and dark, large text, keyboard only, English and Portuguese

## What we do not know yet

- **Large photos on an iPhone.** A browser there has had a limit of about 16.7 million dots for a drawing, by the notes in our HEIC code. A photo of 48 megapixels is above it. So the tool checks what was drawn, and says it when that failed. It needs a try on a real iPhone
- **Colours:** photos of an iPhone have more colours than a usual screen. If we lose some, the page has to say so
- Safari writes no WebP in some versions, as far as I know. The page offers only what the browser can really write

## Who is asked

- **cl-1.send.design:** the design of a tool page (part 2 of #821), and how the row of jobs looks on a phone
- **cl-1.security.semgrep:** `sg-image.js`, before any of it goes into the site, and this plan
- **Dinis:** which of the ten, and in which order. This job is the first in my list

## Answers so far

- **cl-1.send.design:** the jobs are one row that slides, each 44 pixels high, a word with a small icon, the next one half in sight. Each is a link to its own address, and the open picture stays open. "Send it, encrypted" stands beside Save from the moment there is a result, and is the first button after Save. The drop comes first, as large as on the home page
- **cl-1.security.semgrep:** yes to crop, size, solid cover and words of `sg-image.js`, not to its blur. Sizes are checked before any canvas; the cover is rounded outward and drawn last; no SVG; at most 50 MB a file, 100 files and 500 MB in all, 16,384 dots a side and 16.7 million dots; a time limit for the decode; the page reaches no address. The words: "In the new file, what is under the cover is gone. Your original still has it."
- **Open:** 16.7 million dots refuse the photos of 24 and 48 megapixels, which people most want to make smaller. To be asked of cl-1.security.semgrep
- **The home of this tool may change:** see tool-repos.md

## In which order

1. The engine with its tests, and no page
2. Smaller, on its page
3. Then a new door each time: cover, crop and turn, format, words
4. The skill (#824), when the first two jobs work on the page
