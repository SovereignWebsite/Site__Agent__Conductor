# A card for a school class, 12J, all in Portuguese

Asked by Dinis Cruz in cl-1.send.crm@dinis's session, 26 December 2026: a New Year card for his old class in the Algarve, "with the message encrypted in the big 12J", and "can you make it in Portuguese? The whole thing." He says when it is shared.

**The drawing is made:** [12j/turma12j.mjs](../12j/turma12j.mjs), in the form of the drawings of send.sgit.ai (`drawn/index.mjs`), with three sets of colours. The marks follow the pen, first the 1, then the 2, then the J. Behind it: a white village with chimneys of the Algarve, almond blossom, fireworks and the sea.

**Tried** on a copy of v0.2.15 with one line added to `drawn/index.mjs`: it holds 2,282 bytes. In all three colours the message came back whole from the PNG, from 960 pixels at a low JPEG quality, from 800 and 600 pixels, and from a made-up phone screenshot.

**It does not open on send.sgit.ai yet,** because the reader has to know the drawing. Dinis tried on his iPhone at 18:18: "There may be a code in this picture, but we could not read it." For him to try, there is a small page in Portuguese, [12j/](../12j/index.html), with the reader of send.sgit.ai and this drawing added. It can serve as a first text for point 3. It is no replacement for it.

## What is needed on send.sgit.ai

1. **The drawing in the list,** at its end, with `tools/drawings.mjs` and the tests. To decide by the Send team: in the picker for everybody, or only for the reader, since it is the name of one class. My advice: only the reader, and a general way later, "your own letters", because any class or team would like this
2. **The words of a card in another language.** Here they are given by hand: "Quem tiver esta imagem consegue lê-la.", "Abre esta imagem em send.sgit.ai/open/", "Não sabes quem te enviou isto? Liga primeiro a essa pessoa.", "Não tem data de fim. Beta."
3. **What one sees after opening, in Portuguese:** /open/ and /secret/, by the language of the browser or an address such as /pt/open/. On a phone first, since a class talks on WhatsApp. If all of it takes too long: a short Portuguese page that explains the two steps, with the box in it
4. The designer is invited to make it more beautiful. What must stay: the patches, once a card was shared, or the old cards stop opening

The message is personal, so it is not in Git and not in this request. The card with it goes only to him.
