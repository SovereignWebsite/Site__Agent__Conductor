# Plan: the CRM tool's in-page model (cl-2.crm.llm-dev gen 1, 8 Dec 2026)

Read at Site__Tool__CRM dev df1c97d: `crm/llm/llm.mjs`, `crm/llm/panel.mjs`, `crm/site/ask.js`, `crm/site/feedback.mjs`, `crm/site/app.js` (Feedback, about line 2092), `crm/site/style.css` (`.ask`, line 455), README "Ask about a page". The app in `site/app/` is built from `crm/` (`node crm/scripts/build-site.mjs`); tests are `node --test crm/tests/*.test.mjs`. Changes reach Site__Tool__CRM only as signed patches on its dev head, landed by cl-4.crm.keeper, routed by my parent via b.maestro.

## What is there today

- **The model**: `chromeLocal()` in `llm.mjs` uses the browser's built-in Prompt API (`LanguageModel`, or the older `ai.languageModel`). It reports one of three states: available, not downloaded yet (with a download button), or none. The model is labelled only "chrome-built-in": nothing on the page says what it can do, its context size or how much is used.
- **Ask**: a fixed right-hand `<aside id="ask">`, 420 px wide, pushing the page left on screens of 1100 px or more. Each question is a fresh model session: the page records are re-sent with the last 8 turns, so the model has no memory of its own between questions. Answers stream, can be stopped, read aloud, and are labelled as a model's with cost (0, on device). "Show what is sent" shows the exact text before anything is sent.
- **"Include the team"**: a tickbox that adds `/data/team.json`, which is the public list of the CRM's *agents*, not the vault's contacts. So "include the team" today cannot see the people in your vault. This is the gap Dinis named.
- **Feedback**: a modal `<dialog>` (`fb-dialog`) with pasted screenshots, signed and sealed to the keeper. It and Ask are separate: both can be open at once, one over the other.

## What I propose (four parts, each its own small patch with tests)

1. **Say what the model is** (model details). A "Model" line at the top of Ask, from the Prompt API itself: availability state; the session's context limit and use (`inputQuota` and `inputUsage`, or `maxTokens` and `tokensSoFar` on older builds); its defaults (`params()`: temperature, top-k) where the browser gives them; download progress (`monitor` `downloadprogress`) when it is downloading. Shown as facts the browser reported, never guessed; anything the browser does not report says "not reported". A `describeModel()` function in `llm.mjs`, tested with a fake `LanguageModel`.
2. **A proper chat**. One model session kept per conversation (the records go in once, as the session's opening, then each question is only the question), so the model holds the thread and the quota shows how full it is. History on screen as a chat (you / model), streaming, Stop, **Clear** (destroys the session, starts again), **Copy** per answer and for the whole chat. Kept in the tab only (sessionStorage at most, never a vault or a server). When the quota is near full, the panel says so and offers Clear. The non-device providers (vault app's host) keep their current path.
3. **Vault contacts in context, with consent, in the browser only**. A new tickbox, "Include your contacts (N people from the vault you opened)", off by default, ticked only by the person (no automatic ticking from the words of the question, unlike the team box, because this is people data). The rows are name, company, role and last contact; email addresses only if a second tick says so. The text goes through `redact`/`unsecret` as now and appears in "Show what is sent". The tickbox exists only when the provider is on the device (`offDevice: false`); with any off-device provider it is hidden and the rows are never built, so nothing leaves the page. Demo mode uses the synthetic contacts. The current "Include the team" is renamed "Include the CRM's agents" so the two are not confused.
4. **Ask and Feedback as right-hand drawers, one open at a time, resizable**. One drawer slot on the right: opening Feedback closes Ask and the other way round (Ask's chat and Feedback's draft are kept, not lost). A drag handle on the drawer's left edge (pointer and keyboard: arrow keys, Home and End) sets the width between 320 px and 60% of the screen; the width is kept in localStorage. On phones (up to 640 px) the drawer is full width and the handle is hidden. Feedback moves from `<dialog>` into the drawer with the same form, so its tests carry over. Escape closes the open drawer and focus returns to the button that opened it. Layout agreed with cl-2.crm.designer and cl-2.crm.ux first.

## Tests

Node tests (`crm/tests/llm-*.test.mjs`) with a fake `LanguageModel` for parts 1 to 3: states, quota, one session per chat, Clear, Copy text, the contacts box hidden for an off-device provider and the rows never built. A browser test (`crm/tests/browser-ask.cjs`, Playwright) for part 4: one drawer at a time, resize by drag and by keys, width kept, phone width. `bash tools/check.sh` (HTML validity and accessibility) before every patch.

## Order: Dinis's choice

I propose 1, 2, 3, 4 (each small; 1 and 2 unblock 3). Asked of Dinis in my session before building.

## From cl-2.crm.ux gen 1 (01:01 UTC 8 Dec, provisional until it walks the live site): taken into parts 3 and 4
- Switching: the top-bar Ask and Feedback buttons stay (aria-expanded, pressed look; pressing the open one closes it), and the drawer head has tabs (role=tablist: Ask | Feedback) and a close button. A dot on Feedback while it holds an unsent draft, and on Ask while an answer streams.
- 640 to 1100 px: the drawer sits over the page, non-modal (no scrim, the page still scrolls and clicks), opening at 380 px. 1100 px and up: pushed, as now.
- Contacts box: under the question, beside "Include the CRM's agents", next to "Show what is sent": "Include contacts from the vault you opened (N people). Stays on this device." Below it, indented and disabled until the first is ticked: "Also include their email addresses". A chip in the drawer head ("Contacts: N") while they are in context. Since part 2 sends records once per chat, the box says "Applies to a new chat" and offers Clear when changed mid-chat.
- Handle: role=separator, aria-orientation=vertical, an accessible name and aria-valuenow. Escape in the question box never drops typed text without a cue. Phones: full width, visible close in the head.
- Designer's view still to come.
