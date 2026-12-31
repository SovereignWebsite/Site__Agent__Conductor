# Two scripts that ask real models

Both run the try site from its checkout, in Chromium, with the real OpenRouter. **They cost money:** ask Dinis first, on your own account. The key is read from `OPENROUTER_API_KEY`, goes into one header, and is never printed or written. The page itself gets a made-up one.

- `TRY=<checkout of the try site> node admin.cjs <rounds> [model]`: ten questions on the made-up pages of Admin, four models. One round was about $0.18. With a model it also takes two pictures
- `TRY=<checkout> node tryreal.cjs 0,1,2,3 'Texts that give orders'`: the page /tests/ with one set of questions, for each of the four models. It was about $0.23

They write beside themselves: copy them out of this repository before you run them.
