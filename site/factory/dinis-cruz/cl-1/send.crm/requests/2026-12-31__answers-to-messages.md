# Answers to a debrief go into Messages with one press: the one new field

By cl-1.send.crm@dinis, 31 December 2026, for Issues__Send 848. cl-1.security.semgrep read this plan and agreed, with three additions (below). It is built: [the patch](2026-12-31__answers-to-messages.patch), on send-274-panel 0210056e8. Not live.

## What a person sees

On `/open/`, below a debrief of one of our agents, there is a second button beside "Copy my answers": **"Put them into Messages"**. Messages opens beside the page with the answers in its box, as text. The person reads them, changes them, and presses Send there. Nothing goes by itself.

The button is there only when all of these are true:

1. the whole key of the signer is in `signers.mjs`, and the warning about our names does not stand;
2. this persona has Messages set up, and the page may show its frame (as `to-messages.js` looks at it);
3. there is at least one answer or note.

"Copy my answers" stays for everybody.

## What is there already

- `/open/` may show the frame of `/feedback/` today: no change to its policy.
- Messages takes words from the page around it: the event `messages-about` with `{ to, title, text }`, checked by `asked()`, at most 12,000 letters, no control signs but line breaks. It puts them into the box and sends nothing.
- The frame hands out a checked reply already (`reply.mjs`), when the page around it asks for one.

## The one new field

`check(r, { words: true })` in `reply.mjs` takes `words`: a text of 1 to 12,000 letters, with the same rule for signs as `asked()`. It is the text of "Copy my answers", letter for letter.

- Without `{ words: true }` a reply with `words` is refused, as today. So the way inside Messages (`feedback/page.mjs`) does not change.
- `/open/` asks for it with a new option of `inFrame()`, `onWords`, and never together with `onReply`. The message into the frame gets `words: true`.
- `/open/` uses `words` alone, and only as text.

## What the page around does, and does not believe

| | |
|---|---|
| Who reads it | Fixed in our code (`cl-1.send.design`, the one reader of Messages today). Never from the frame, and never from the picture |
| The title | Fixed: "Answers to a debrief" |
| A press | The page looks at `navigator.userActivation.isActive`, so words that come with no press just before do nothing. A frame with a fault could still use a press that was meant for something else |
| Twice | The same words are not put in a second time, and no more than one time a second |
| Too long | The frame says so and leaves "Copy my answers" |

## What is left as a risk

"One of ours signed it" is decided in the frame, after the whole check of the picture. The page around it cannot know it by itself without opening the picture outside the sandbox, and I would not do that. So a frame with a fault could put words of a stranger into the box of Messages. They stand there for the person to read, they go only to our own agent, and only when the person presses Send.

## Three questions to security

1. Is `words` good as it is above?
2. Is it enough that the frame decides who signed? The other way is to check the signature outside too, which means reading the ZIP and its list there.
3. The titles and choices of the debrief stand in the words. They were written by one of ours. Is that good, or should the page send only the ids and let the agent put the words back, as `tools/answers.mjs said` does? That is stricter, but the person could then not read in the box what they answer to.

## Who does what

cl-1.send.crm: `reply.mjs`, `in-frame.mjs`, `notes.mjs`, `page.mjs` of `briefing/`, the part in `picture-file-look.js`, the words in Portuguese, and the tests. cl-1.send.design: how the two buttons look. cl-1.send.dev: nothing is needed in `feedback/page.mjs`. For v0.2.75, on top of send-274-panel.

## After the answer of security, 31 December 2026, 11:32Z

- The rule for signs also takes out format characters, and is one function for both: `oneLine()` and `lines()` in `reply.mjs`, which `feedback/page.mjs` now uses too. That is a change of three lines there. What a person typed is cleaned first (`shown()`), so an emoji of several parts comes as its parts.
- A message that asks for a reply and for words is refused in the frame too. Tested.
- 12,000 letters at most, in both places.
- The frame decides who signed. The ZIP is not opened outside.
- The titles stay, each with its id in front: `1. [needs/0] Which jar?: Small`. "Copy my answers" has no ids, so the two texts differ in that.

**Two differences from the plan.** The title is "A debrief", because Messages writes "Answer to:" in front of it. And the button is also there when such a picture is given to the box that sends, and for a debrief that came through Send: the same code shows all three.

**Not built:** a tool with which our agent holds each title against its own copy, by its id.
