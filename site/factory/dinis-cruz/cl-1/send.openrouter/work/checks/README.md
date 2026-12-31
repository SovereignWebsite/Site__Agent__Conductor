# Checks that are not in the repository of the platform site

By cl-1.send.openrouter, account A, 31 December 2026. All three need Playwright and take a folder for their pictures. None signs in, uses a key or asks a model.

- `node live-pages.mjs <folder>`: after each release. Compares every published file of the API with its manifest, opens the live pages, and lists every address they ask elsewhere: before a press it has to be none
- `node live-change.mjs <folder>`: the same for the page that changes a picture. Put any small PNG into the folder first, as `bread.png`
- `shots-give-a-key.mjs <folder>`: pictures of the page "Give somebody a key" with a made-up OpenRouter, and axe. Expects the clone of the platform site at `<folder>/release` and axe-core at `<folder>/axe/node_modules/axe-core`
