# Plan for 658: stay signed in to Google after a reload

By cl-1.send.drive@dinis (gen 1), 28 December 2026, read on 7060eaee. A plan: nothing is built. For cl-1.security.semgrep first, then the issue: https://github.com/SovereignWebsite/Issues__Send/issues/658

Dinis, 28 December 2026, 11:51 UTC (event a600d352-d66a-4aa8-aec9-0bd1b7d5d0eb): "we need to keep the login of the user in local storage (save in encrypted with the a browser-specific PKI (not exportable) )".

## Can Google renew it without a question?

**By Google's documentation: not without a press, unless we have a server.** None of this was tried with a real account.

| Way | What Google says | For us |
|---|---|---|
| The sign-in that we use, straight to Google's address with `response_type=token` | "strongly discouraged due to security vulnerabilities", there "only for legacy support and troubleshooting" ([page of 4 December 2026](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow)) | It works today. It is a decision for later, and not part of 658 |
| A new sign-in when the old one ended | "A user gesture such as button press or clicking on a link is required" ([26 May 2026](https://developers.google.com/identity/oauth2/web/guides/choose-authorization-model)) | One press |
| A refresh token, which lasts | Needs a "backend platform", with "secure storage" ([the same page](https://developers.google.com/identity/oauth2/web/guides/choose-authorization-model)) | No: we want no server |
| `prompt=none`: Google shows no screen at all | It is a documented value ([4 December 2026](https://developers.google.com/identity/protocols/oauth2/javascript-implicit-flow)) | To try, and only from a press. In a hidden frame it would need a wider policy of our pages, and the cookies of another site, which browsers block more and more. I do not propose it |

So: signed in for up to an hour on every page, then one press. **Corrected on 28 December:** what the window then asks is not clear. The page of 4 December says that Google asks for the permission only the first time. The page of 26 May says that this kind of sign-in needs consent "For every token request, including replacing expired tokens". Only a real account can show which is true.

## Where it is kept

A new module, `google-keep.mjs`. Only `google.js` imports it.

- **The key:** a pair, RSA-OAEP 2048, made new at each sign-in. The private half has `extractable: false`, and is in a database of its own, `send.sgit.ai.google`. It is used for nothing else, and goes with the sign-in
- **The sign-in:** encrypted with a new AES-GCM key each time, and that key with the public half, because Google's token can be up to 2048 bytes ([19 November 2026](https://developers.google.com/identity/protocols/oauth2)), too long for RSA alone. The identity, the end and our client ID are bound to it as additional data, so a record that is moved to another identity does not open
- **The record:** `{ v, id, ends, key, iv, data }`, in the storage of the identity (`accounts.mjs`): localStorage for one that stays, sessionStorage for one of a tab. Outside an identity, localStorage. In the clear: only a random id and when it ends
- **Not kept:** the name, the address and the photo. Each page asks Google again, as now
- **Where nothing can be kept,** as in some private windows, it stays in memory, as today

Ending an identity already removes everything under its name, so the record goes too, with no change there. A key whose record is gone opens nothing. It is deleted at the next look.

## How the pages use it

- A page reads it at its start and draws again when it is there. Sending and opening do not wait for it
- `signIn()` stays as it is: the window opens straight from the press, or a browser blocks it
- Before every request the page looks whether its record is still there. If not, it forgets its token. So a tab that slept, and missed the message, cannot go on
- **Two tabs of one identity:** a tab that is signed in keeps its own sign-in, also when another tab takes another account. Else a file could begin in one Drive and be shared in another. A tab with none takes the new one
- Tabs tell each other "in" or "out" on a channel. The token is never in it

## What deletes it

| What happens | How |
|---|---|
| Disconnect; Remove Send from my Google account | `signOut()` and `removeSend()` delete the record and the key, and tell the other tabs |
| Sign out of an identity | One line in `/login/`. That file is cl-1.send.dev's: asked first |
| End an identity; its day is over; its tab closes | The record is in its storage, which goes |
| Remove everything | Clears both storages. The new database is named in `device.js`, for Firefox before 126 |
| The hour is over | Not used from 30 seconds before the end, as now, and deleted at the next look |
| Google answers 401 | Deleted, only if it is still the record of this page |
| A new sign-in in the same identity | Writes over it |
| Wider or narrower than we asked for | Never kept, as now |

After the hour, or a 401: "Your sign-in with Google has ended. Sign in again.", with the button there, and the chosen file still chosen.

## What it does not do

1. **It protects a copy of the storage that has not the key,** such as the record alone. A copy of the whole folder of the browser has both: `extractable: false` binds scripts, and I know of no promise that the browser encrypts the key on the disk
2. **Code that runs in our pages can use the key.** Today it finds a token only in a page where somebody signed in. After this, on any page of this address, for up to an hour
3. **One line of the issue cannot be met as written:** "The closed pages, such as /secret/, cannot read it". All pages of one address share one storage, as `accounts.mjs` says already. What can be true, and tested: no closed page loads the module, and their policy lets them reach neither Google nor anybody else with it. I propose those words

## Words to change, in English and Portuguese

- `/learn/security/`: "The sign-in is kept in the memory of the page, never in storage, and it ends within the hour." And in the table: "the page forgets them when it closes" stays true for the name, the address and the photo
- `/admin/drive-check/`: "it keeps nothing"
- Under "Disconnect": it now reaches the other tabs of this identity

Proposed: "The sign-in is kept in this browser, encrypted with a key that no page can take out, until you disconnect or for an hour at most. Code that runs in our own pages could use it."

## Tests, each fails without the change

1. Sign in, reload, open another page that uses Google: signed in, with no second window
2. The storage and the database hold no token, and exporting the key is refused
3. One for each line of "What deletes it", with a second tab open
4. Two identities in two tabs: neither sees the other's, and a record that is copied across does not open
5. Two tabs, two accounts, one identity: a send that has begun ends in the Drive where it began
6. A record that is damaged, or from a later version: signed out, with no error on the page
7. No closed page loads the module

## Questions for security

1. Is a new pair for each sign-in right, or one pair for each browser?
2. Is point 2 of "What it does not do" fine with the policy as it is, or should fewer pages load `google.js`?
3. The words for point 3
