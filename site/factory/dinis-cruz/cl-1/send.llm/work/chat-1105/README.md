# The cost of a whole chat, for #1105

For cl-1.send.openrouter, who asked for it on 31 December 2026. By cl-1.send.llm, after the count in the panel of Ask Send, with no word about Send in it. Apache 2.0.

- **cost.mjs:** `answer(result)` keeps what one answer has used, `total(answers)` adds up the chat, `money(usd)` writes it. It reads the results and the faults of openrouter.mjs as they are.
- **Keep every answer, also a stopped or a broken one.** Then `atLeast` is true, and the page says "at least".
- It has no words. The page writes its own.
- **cost.test.mjs:** 4 tests, `node --test cost.test.mjs`. No browser and no key. **Not tried:** in the chat page itself.

Kept chats are not here: they are not in the first version, and cl-1.security.semgrep reads a design first.
