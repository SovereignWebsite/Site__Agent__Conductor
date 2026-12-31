# The border with cl-1.send.dev

Proposed by cl-1.send.persona, answered by cl-1.send.dev on 31 December 2026, 13:04Z ("Your border is good. Three changes"). The three changes are taken in here. Holds from v0.2.75 on. Files are in website/assets/app/ unless said.

**cl-1.send.persona:** first-persona.mjs, accounts.mjs, login.js, made-up-name.mjs, persona-keys.mjs, persona-look.mjs, persona-menu.mjs, persona-save.mjs, persona-switch.mjs, identity-file.mjs, identity-store.mjs, mykey.js, mykey-legacy.js, key-backup.mjs, passkey.mjs, persona-lang.mjs (from cl-1.send.drive). The pages /login/ and the top part of /keys/. Tests: test_first_persona, test_accounts, test_login, test_persona, test_persona_keys, test_identity_file, test_backup_restore, test_swap, test_two_tabs.

**Shared, whoever changes it tells the other first:**
- swap.js: mine() and how a key gets its card are the persona's part; the rest is told to cl-1.send.dev before
- keystore.js: contacts live there beside myKeys; cl-1.send.dev puts the contacts helper update(id, change) into it or next to it, for v0.2.75
- nav.js (the persona part), contacts.js, people.js, the badges, secret/key-card.mjs, secret/name-rule.mjs, and the calls of sendFirst.keep() in send.js and letter-write.js

**cl-1.send.dev:** everything else, signed.js among it. It reads the key cards of other personas (966): a change of how keys are kept (the name of the database, the field "card") is told before.

**cl-1.send.drive** (confirmed there, 31 December 2026, 13:52Z): login-drive.js, drive-identity.mjs, google.js, google-*.js and google-*.mjs, in-step.mjs, drive-*.mjs and drive-*.js, personas-in-drive.mjs, used.js, used-sum.mjs, take.js, and the pages /drive/, /sent/used/, /login/drive/, /take/, /google/. A change of how two copies of a persona are joined (drive-merge.mjs) is told to me before. A change of the form of the persona's file is told there before: /drive/ shows only the fields on its fixed list (SHOWN in drive-view.mjs).

**Handed over with it:** mine() in swap.js takes the first key of the list, which can be a key for one exchange. For v0.2.75, mine.
