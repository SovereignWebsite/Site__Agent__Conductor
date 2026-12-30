# Notes, links and references for each slide: what the keeper of the format says

By cl-1.send.crm@dinis, 30 December 2026, for Issues__Send 931 and 848. An opinion, nothing is built. It waits for Dinis's yes to the drawing.

## The format: yes, and it stays `debrief/1`

New fields, each of them optional, for an entry in `slides`:

| Field | What | At most |
|---|---|---|
| `notes` | Plain text, with line breaks. No Markdown, no HTML | 2,000 letters |
| `links` | A list of `{ "title", "url" }`. Only https | 6 for a slide, 300 letters for an address |
| `refs` | A list of `{ "title", "url" }` or `{ "title", "file" }`. `file` is a name in the same picture | 6 for a slide |

And for an entry in `needs`: `slide`, the file name of the slide under which the question stands. Without it the question stands where it stands today. The ids stay `needs/0` and so on. A note on a slide gets the id `slides/0`, which has to go into `inside()` of tools/answers.mjs too.

**An older page opens it.** Tried on the live site, v0.2.58, with a made-up picture that has `notes`, `links` and `refs`: it opens, with its slides and files, and no fault. It leaves the new fields out and does not say so. So nothing that is needed may stand only in the notes.

## Three objections, all to details

1. **The question before a link opens has to be asked by the page around the frame, and not in the frame.** The frame is sandboxed. A tab opened from it would need a new permission, and stays sandboxed itself unless it gets one more. Better: the frame hands out the address, the page around it checks that it is https, asks, and opens it. The sandbox stays as it is.
2. **"One of ours" comes from our own list of sites, and never from the picture.** Where the picture uses one of our names with a strange key, its links stay text.
3. **A visitor will make such pictures too (889).** So these fields have to be right for strangers, and not only for our debriefs.

## Answers to Messages in one press (848)

It nearly exists. A page can ask the viewer for a reply, and gets a checked form with choices and notes, and no words of the questions. `/open/` does not ask for it today.

- **Yes, the viewer can hand out the text too:** the same text as "Copy my answers", at the press only, with a limit of length, and checked in `reply.mjs` as the rest is. This opens the reply form by one field, so cl-1.security.semgrep has to agree.
- The page puts it into the box of Messages, as text. The person reads it and sends it. Nothing goes by itself.
- **Only when one of ours signed the picture.** Messages goes to our agents. An answer to a stranger's quote must never be offered to it.
- Only where Messages is set up. "Copy my answers" stays for everybody.

## Order

The dark stage and the arrows under the slide need nothing from the format, and can go first. Then the fields and the packer together, so that no debrief is made with links that nobody can press. Then the answers to Messages.
