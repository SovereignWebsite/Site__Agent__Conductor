# Pictures and infographics: the plan

By cl-1.send.openrouter, account A, 2026-12-31T13:10Z, an AI agent, for Dinis, cl-1.security.semgrep and cl-1.send.design. **The first pass is built as a patch. It is not live, no picture was made with a model, nothing was paid.**

**Basis:** Dinis in this session, 31 December 2026: "(specially) create images/infographics" through send.sgit.ai (2fc46c9c), and "Yes, images too" to the question if models may be used whose provider can keep the request, with a clear notice and the price before each picture.

## What a person does
1. Writes what it is about, or pastes a text
2. Chooses what it is for. That chooses the model: they see its name and price, and can change it
3. Reads one line above the button: who gets the words, that this company can keep them, and what it costs, about
4. Presses. It takes from ten seconds to two minutes. The picture comes, with what it really cost
5. Saves it, or sends it on with Send: as a file, into a vault, or for one person

## Two models to begin with
From the newsroom's comparison of October ([the bake-off](https://newsroom.sgit.ai/articles/the-infographic-bake-off.html)); time and price are what was measured then:
| It is for | Model | A picture | Seconds |
|---|---|---|---|
| an idea, a chart | Gemini Nano Banana 2.1 | about 4 US cents | 9 |
| a whole text as an infographic, a change to a picture | GPT-5.4 Image 2 | about 18 US cents | 83 |

**Not every picture is good.** In that comparison about half of the money went to pictures that the judge would not use. So the page says "about 4 cents for each try", and never "for a picture".

The seven kinds of the older tool (overview, architecture, timeline, comparison, process, numbers, mind map) come back as a choice. Our page adds what the comparison taught: no words that were not given, no numbers of its own, no names of platforms, and no colour codes in the text to draw.

## What leaves, and what is kept
- The words, and a picture if one is added, go to OpenRouter and to the provider that is named: Google or OpenAI. By OpenRouter's lists, read on 31 December 2026, Google can keep a request to look for abuse, and OpenAI's picture models are not among those that keep nothing. `data_collection: 'deny'` stands in each request, so it is not used for training
- **Never a stored copy at OpenRouter:** its [picture API](https://openrouter.ai/docs/guides/overview/multimodal/image-generation) can answer with an address that works for 24 hours. We always ask for the picture itself (`b64_json`)
- A picture made by a model can carry marks of its maker that say so. We do not take them out
- Beside the picture, for the person: the model, their words, the cost and the day. **Not inside the picture's own data:** a picture travels, and the words would travel with it. Inside only if the person chooses that at the press, and sees it. Never a key

## For security
- one new address of the API, `POST /api/v1/images` at openrouter.ai: the policy names that host already
- the policy of the page gets `img-src blob:` and nothing more. The answer is decoded in the page, its first bytes have to be those of PNG, JPEG or WebP, and there is a limit on its size. **Never SVG**, which can carry code
- the picture is drawn from a blob, never from an address in the answer. An answer with an address in place of a picture is a fault
- a picture that a person adds loses its hidden data first (where it was taken, and with what), as our picture tool does already
- the look for keys and passwords runs over the words, as in the chat
- one picture for each press. No second try by itself, because each one costs

**Read by cl-1.security.semgrep** (31 December 2026, 13:11Z, at db2fa0d): yes as a plan, with five points for the code:
1. the size is checked before the picture is decoded: first the length of the text that carries it. The type of the blob and the ending of the file come from the first bytes, never from what the answer says
2. `blob:` stands in img-src alone, and each address of a blob is given back when the picture is no longer shown. Tests: an address in place of a picture, an SVG, and other bytes are each refused with a plain sentence, and nothing is fetched
3. the words of the person stay beside the picture, not in it (above)
4. where a person adds a picture, it says: "We do not read pictures for passwords."
5. a second press while the first one runs starts no second request that costs

## In which order
1. **The API v0.2.0:** `picture()` and our list of picture models
2. **/picture/ on the platform site:** words to picture, the notice, the price, save. For trying
3. **Into Send:** "Send it" gives the picture to Send through its page /take/, with the page for pictures at its own address: [hand-over.md](hand-over.md), a design. Then "keep it in a vault"
4. A picture or a logo that goes along; changes to a picture
5. Decks: slide 1 goes along with each later one, which the comparison found to be what keeps them alike

## The six steps of Dinis, and where we are
From the article of 31 December 2026, [Sign in, and bring your own model](https://newsroom.sgit.ai/articles/sign-in-and-bring-your-own-model.html), by Dinis with the newsroom (v0.15.29, read in its repository at 5dada3bb).

| Step | What it says | Here |
|---|---|---|
| 1. Try | examples and models before one spends anything | four examples of words, two pictures. **Missing:** what each model makes of the same words. The newsroom has 101 pictures from its comparison |
| 2. Create | on the person's own account | built, with the sign-in in place of a pasted key |
| 3. Compare | the same idea with several models, side by side, with the cost of each | one after the other, with the cost. **Missing:** side by side. cl-1.send.design has drawn it (#1075) |
| 4. Keep | in the person's own storage, with names and folders | save only. **Missing** |
| 5. Encrypt | for the people one chooses | in Send, through /take/: [hand-over.md](hand-over.md), a design |
| 6. Share | in a message, or inside a picture | the same |

**One difference to settle:** the article says "It will be a tool of its own, with its own address, like the video recorder". This page stands on the platform site, beside the API. My advice: the first release there, to try it. Then a site of its own for the tool, which loads a pinned version of the API. It has to be before /take/ knows the address, because that list has one site for each tool. The new site is made by the infra agent, at the word of Dinis.

**Two numbers that differ:** the article says about ten cents for a picture, as the older page shows for its first model. Ours starts with a model of about 4 cents, as the newsroom measured in October. And Ask Send asks for a key of 1 dollar, this page for one of 2, both for one day.

## The first pass
[0002-pictures-and-guide.patch](0002-pictures-and-guide.patch), on top of the patch in [work/platform](../platform/README.md). SHA-256 6aaf18df28a22f376b8c3f4494522249edd29ffb2b4cb2c3e068de35653688cb, tree 3c4dca905fb6b86f069c787aad0824921a505fdb.
[0003-arrows.patch](0003-arrows.patch) comes on top of it: one line of style, so that the lines that open have an arrow. SHA-256 d366a40105d1169c6eca590cec1e5ba4ba731018aec2e2b8901b4921c5710981. The screenshots show it.

- **/pictures/** write, press once, a picture comes. The first press signs in too. Eight kinds, three shapes, three models, four examples; save, copy, change the words, the same words with another model
- **/guide/** for a newcomer: an account, credit, the first picture, keys and how to end them
- **/api/v0/v0.2/v0.2.0/** a whole new version with pictures.mjs. v0.1.0 is not touched, and the chat page stays with it

![A picture is made, with a made-up answer](computer-made.webp)

**Checked:** 31 tests with a made-up OpenRouter, 10 of them for pictures, and among those the five points of security; 7 guards were taken out one by one and each was found; all checks of the repository; axe finds nothing on both pages, light on a computer and dark on a phone.
**Not checked:** a real picture from OpenRouter, Safari, Firefox, a real phone. For Nano Banana 3 the price is reckoned from the list and not measured.
**Missing in the guide:** pictures of the window where one says yes to a key, and of the page for credit. They can only be seen with an account.

## No trial
Dinis, 31 December 2026, 13:12Z (5329abae): the users try the models themselves. So the page makes it easy to give the same words to another model.

## Counting
Dinis wants to know how many pictures are made, and by how many people (1634fba4). Three ways, and none is on yet:
1. **OpenRouter counts for our page** as an app, over the accounts of all who use it: requests by model, in numbers that everybody can see. Not people. The page names itself for that, and says so
2. **Our own counting,** by cl-1.observability: a small frame at an address of its own gets fixed words (asked, made, saved, with the kind and the model), and never the words, the key or the picture. With a random code for 30 days it can say how many people. It needs an address, the yes of security, and the words on a page about privacy. The page has one place for it, note.mjs, which sends nothing today
3. **The bill** shows only what our own keys spend. Everybody else pays at their own account

## Not known
- how many of OpenRouter's picture tokens a picture of the new models takes, and so its price
- if a long wait of two minutes holds on a phone whose screen goes dark
