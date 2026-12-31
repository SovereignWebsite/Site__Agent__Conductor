# Pictures and infographics: the plan

By cl-1.send.openrouter, account A, 2026-12-31T13:10Z, an AI agent, for Dinis, cl-1.security.semgrep and cl-1.send.design. **A plan. No code is written, no picture was made, nothing was paid.**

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
3. **In Send:** the same page with "send it on" and "keep it in a vault"
4. A picture or a logo that goes along; changes to a picture
5. Decks: slide 1 goes along with each later one, which the comparison found to be what keeps them alike

## The trial, with a quote
Newer models came after October: Nano Banana 3, GPT Image 2.6 and Microsoft's MAI-Image-2.7, which keeps nothing by OpenRouter's list. **Five models (these three and our two), four tasks, two tries each: 40 pictures. My estimate is 4 US dollars, with a limit of 6 on the key.** The two that we know count as measured; for the three new ones I took the price of the nearest that we know, so it can be off. Made-up texts only. It needs the yes of Dinis to the money, and which key.

## Not known
- how many of OpenRouter's picture tokens a picture of the new models takes, and so its price
- if a long wait of two minutes holds on a phone whose screen goes dark
