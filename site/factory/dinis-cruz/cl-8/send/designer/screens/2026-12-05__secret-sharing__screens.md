# Screens S1 to S11: secret sharing on send.sgit.ai (designer draft v0.2)

By cl-8.send.designer@dinis (gen 1), 5 Dec 2026, for board items S-3 (v0.1) and S-13 (v0.2), and the spec `../../cell/specs/2026-12-05__secret-sharing.md` (v0.2 at 6c9a566, owner cl-8.send.conductor). A design draft for the cell, not a decision: nothing here is built or published, and the words on the screens are proposals for Dinis to change (spec 10.5, the name on the pages, is still open).

Starting points, each read by clone on 5 Dec:
- May pack wireframes: the-cyber-boardroom/SGraph-AI__App__Send dev 522192c, `team/roles/dev/reviews/05/07/share-a-secret/03-ux-wireframes.md` (screens A to I). Kept: Secret tab beside File, 1 view and 24 hours as defaults, radio choices not drop-downs, monospace secret, calm "already viewed" page that asks "was this intercepted?", the kill link kept apart from the share link. Changed: no reading on page load (spec 6.1), a phone-sized frame, states the pack lacked.
- The live look: SGit-AI/SGit-AI__Website__Send 063bef9 (site v0.1.4). Colours only from `website/assets/themes.css` tokens (Night, teal `--sg-accent` on navy, is the default; Day the same teal on white). Buttons `.btn`, `.btn.secondary`, `.btn.danger`; notes `.sg-warn`, `.sg-note`; system font, `--sg-font-mono` for anything secret (`website/assets/site.css` lines 2 to 9, 98 to 120). The open page already waits for a button press before downloading (`website/assets/app/open.js` lines 25 to 46): the secret pages follow the same habit.
- What the server can say: `Transfer__Service.get_transfer_info` (SGraph-AI__App__Send 522192c, `sgraph_ai_app_send/lambda__user/service/Transfer__Service.py` lines 127 to 140) returns `status` (`pending`, `completed`, `exhausted`, `deleted`), `download_count`, `max_downloads`, `downloads_remaining`, `expires_at`, `is_expired`; an unknown id answers nothing (404). Every recipient state below comes from that one call, without spending a view.

## Changes from v0.1 (to match spec v0.2)
- Words to say aloud (H3) are gone for secrets (spec 4 H3, security F1): S1 has two ways, not three; S3c and S5b are removed.
- S5 checks a typed key before anything is spent: the transfer id is derived from the key (spec 4 H2, A10), so a wrong key is refused on the page. The keep-the-download fallback stays, marked as the fallback.
- Secrets open on the existing open page, `/open/#s1/...` (spec 6.2, A8; the `s1` mark from the client v0.1.2 plan 2.5a), not `/s/`. A damaged secret link is refused outright, nothing spent. The page strips the fragment from the address bar first (spec 4 H1.6); S4 says what that means for a reload.
- Wording follows spec principle 6 (security F6): "deleted after it is viewed", never "can be read once".
- The state order is the spec's table (section 5, as of 7fa00ed): not found, not ready, deleted, already viewed, expired, so a secret viewed and then expired still says it was viewed (Q-F12). The four added states are now in the spec.
- S3 nudges the sender to send the key separately for anything important (S-F3). S6 labels the text "written by the sender" (S-F8) and warns that the clipboard may keep or sync what was copied; it does not claim to clear it (spec 7, S-F12, security S-10).
- S10 shows "was it read?" (now Phase 1) and handles 403, 404, 409 and `already_deleted` (D-F6). The delete route needs no access token (spec 2), so a kill link works on any device.

## How to read the frames
- Each frame is a phone at 360 CSS pixels wide, portrait. Wider screens centre the same single column at most 34rem wide; nothing new appears on a desktop.
- `[ Label ]` is a button (`.btn`, at least 44 by 44 pixels to touch). `( )` and `(•)` are radio choices; `[1 view|3|10]` is a segmented radio group. `┃` marks the selected tab. `▸` marks a disclosure that opens in place.
- Text in the frames is the proposed wording. Times are examples, shown in the reader's own time zone and locale.
- The header on every page is the site's: brand `send.sgit.ai`, the menu button, nothing else. The recipient pages (S4 to S9) carry no menu at all: a person holding a secret has one job.

---

## S1. Create (Secret tab)

```
┌────────────────────────────────────┐
│ send.sgit.ai                    ☰  │
├────────────────────────────────────┤
│ ┌────────┐┏━━━━━━━━━━┓             │
│ │  File  │┃  Secret  ┃             │
│ └────────┘┗━━━━━━━━━━┛             │
│                                    │
│ The secret                         │
│ ┌────────────────────────────────┐ │
│ │ Paste a password, key or code  │ │
│ │                                │ │
│ │                                │ │
│ └────────────────────────────────┘ │
│ [ Hide ]                 0 chars   │
│                                    │
│ Note for them (optional)           │
│ ┌────────────────────────────────┐ │
│ │ e.g. Wi-Fi for the office      │ │
│ └────────────────────────────────┘ │
│ Locked with the secret; we never   │
│ see it.                            │
│                                    │
│ Can be read                        │
│ [ 1 time ┃ 3 times │ 10 times ]   │
│                                    │
│ For                                │
│ [ 1 hour │ 24 hours ┃ 7 days ]    │
│                                    │
│ How it reaches them                │
│ (•) One link                       │
│ ( ) A link, and the key apart      │
│     (safer for anything important) │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ Deleted after it is viewed, or │ │
│ │ in 24 hours if it is not.      │ │
│ └────────────────────────────────┘ │
│ [      Create secret link       ]  │
│                                    │
│ Locked on this device before it    │
│ is sent. The server cannot read it.│
└────────────────────────────────────┘
```

Behaviour:
- Defaults need no touch: 1 time, 24 hours, one link (spec 3.3, 9.1). The summary box restates the choices in one sentence and changes as they change; it is the line people read.
- With 3 or 10 views the summary reads "Deleted after it is viewed 3 times, or in 24 hours." Never "can be read once" (spec principle 6).
- No "words to say aloud" for secrets (spec 4 H3): the File tab keeps friendly tokens, where the site says what they are.
- "A link, and the key apart": the button reads "Create link and key".
- The secret field: `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="off"`, `spellcheck="false"`, so a phone keyboard does not learn or suggest the secret and the browser's enhanced spell check, which sends text away to be checked, never sees it (spec 7). The note field gets the same, since it is encrypted with the secret; font size at least 16 pixels, as iOS Safari zooms the page into smaller fields (the site's textarea is `--sg-fs-small`, `site.css` line 101; the secret field overrides it). "Hide" masks the text while typing and becomes "Show".
- The secret and the note are never written to storage, the address bar or logs (spec 7). After creation both fields are cleared; on failure they stay (in the page only) so the person can retry. The page pads the secret before encrypting (spec 7); nothing on screen changes for it.
- If no access token is set, a `.sg-warn` box sits above the tabs (wording from the live page, `website/pages/index.html` line 8): "Beta: creating a secret needs an access token. Set one in Settings. Opening a secret needs nothing." Kept until Dinis answers spec 10.1 (who may create on day one); the box is the one place that changes with his answer.
- A small link under the button, "For agents: send a secret from code", goes to the agent recipe (A1), when one exists.

## S2. Locking and sending

```
┌────────────────────────────────────┐
│ send.sgit.ai                    ☰  │
├────────────────────────────────────┤
│                                    │
│ Sending your secret                │
│                                    │
│  ✓ Locked on this device           │
│    (AES-256-GCM)                   │
│  ◌ Sending the locked copy         │
│  ○ Done                            │
│                                    │
│ The key stays here. Only the       │
│ locked copy leaves this device.    │
│                                    │
└────────────────────────────────────┘
```

- Usually under a second; the frame shows only if it takes longer than about 300 ms, so it does not flash. Steps are announced in an `aria-live="polite"` region; no spinner animation when the person asks for reduced motion.
- Failure (`ENETWORK`, `EEDGE` or an HTTP error from the client, send-transfers.js lines 52 to 64): "Not sent. Nothing was stored. [ Try again ]", the secret still in its field. A missing or refused access token says so in those words, with a link to Settings.

## S3. Done (sender)

### S3a. One link (H1)

```
┌────────────────────────────────────┐
│ send.sgit.ai                    ☰  │
├────────────────────────────────────┤
│ ✓ Your secret link is ready        │
│                                    │
│ Send this to them                  │
│ ┌────────────────────────────────┐ │
│ │ send.sgit.ai/open/#s1/9c41e0…  │ │
│ └────────────────────────────────┘ │
│ [ Copy link ]  [ Share… ]  [ QR ]  │
│                                    │
│ Deleted after it is viewed, or at  │
│ 02:31 tomorrow (6 Dec) if not.     │
│ They will see a "Reveal" button;   │
│ nothing is used until they press   │
│ it.                                │
│                                    │
│ For a password that matters, send  │
│ the key apart: [ Make it two parts]│
│                                    │
│ ╔════════════════════════════════╗ │
│ ║ For you only: the kill link    ║ │
│ ║ Deletes the secret before it   ║ │
│ ║ is read, and shows whether it  ║ │
│ ║ has been. Do not send it.      ║ │
│ ║ Shown only now.                ║ │
│ ║ [ Copy kill link ]             ║ │
│ ╚════════════════════════════════╝ │
│                                    │
│ [ Done ]       Create another      │
└────────────────────────────────────┘
```

- The share link is `https://send.sgit.ai/open/#s1/<id>/<key>` (spec 6.2; mark from the client v0.1.2 plan 2.5a), shortened on screen and copied whole.
- "Make it two parts" (S-F3) shows only on the one-link path and only until the share link has been copied or shared. It deletes the secret just made (with its own kill secret, so no second live copy is left) and returns to S1 with "A link, and the key apart" chosen and the text still in the field. Once the link has left the page, the hint is replaced by a plain line: "Next time, choose 'A link, and the key apart' for anything important." (A design choice; a plain sentence alone is simpler if the conductor prefers.)
- The share link is the one strong element. "Share…" opens the phone's share sheet (Web Share) with the share link only; it is hidden where the browser has no share sheet. "QR" opens the code in place (the site's `qrBox`, drawn on the page, `send.js` line 118), for handing from a laptop to a phone.
- The kill-link box is apart, below, with a `--sg-danger` border and its own heading, and never inside "Share…", the QR or an email (spec 6.3). Its copy button says "Kill link copied" so the two cannot be confused.
- "Done" with the kill link not yet copied asks once: "Leave without the kill link? You will not be able to delete this secret early." [ Leave ] [ Copy kill link ].
- The key is not kept on this device. Whether the kill link may be kept is review point 5; this draft keeps nothing.

### S3b. A link, and the key apart (H2)

```
│ ✓ Your link and key are ready      │
│                                    │
│ 1. Send the link one way           │
│ ┌────────────────────────────────┐ │
│ │ …/open/#s1/9c41e07ab2d3        │ │
│ └────────────────────────────────┘ │
│ [ Copy link ]  [ Share… ]          │
│                                    │
│ 2. Send the key another way        │
│    (a call, a text, in person)     │
│ ┌────────────────────────────────┐ │
│ │ K7mN pQ2x Rt8v Lw3a Zc9d Hy4b  │ │
│ │ Ue6f Jk1s Mn5g Pq0r St7w Xy2   │ │
│ └────────────────────────────────┘ │
│ [ Copy key ]                       │
│ The link alone opens nothing.      │
│                                    │
│ (kill-link box and Done as S3a)    │
```

- The link's id is derived from the key (spec 4 H2), so the link carries no key.
- The key (43 characters, base64url, from `exportKey`) is shown in groups of four; the copy button copies it without spaces, and S5 accepts it with or without spaces. It is meant for a text or a second app; read aloud, upper and lower case are easy to get wrong (designer review point 3), but S5's check now makes a slip cost nothing.

## S4. Recipient: before viewing (the holding page)

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│                                    │
│ 🔒 This link holds a secret        │
│                                    │
│ It is deleted after it is viewed.  │
│ If not viewed, it expires at 02:31 │
│ on 6 Dec (in 23 hours).            │
│                                    │
│ When you reveal it, it is deleted  │
│ from the server. Have somewhere to │
│ put it (a password manager) ready, │
│ and check no one can see your      │
│ screen.                            │
│                                    │
│ [        Reveal secret          ]  │
│                                    │
│ Unlocked on this device. The       │
│ server cannot read it.             │
└────────────────────────────────────┘
```

- On load the page first strips the fragment from the address bar (`history.replaceState`, spec 4 H1.6), keeping id and key in memory only, then calls only `info`, with no prefetch (acceptance 11.1). With 3 or 10 views it reads "It is deleted after 3 more views. Revealing it here is one." With no expiry the expiry line is left out (May pack screen D logic).
- Because the address bar no longer holds the link, a reload or a bookmark opens an empty open page. S4 adds a small line under the button: "For your safety the link is no longer in the address bar. To come back, open the original link again." Leaving S4 needs no prompt (nothing has been spent).
- No sender's name: the server does not know it, and the note is inside the encryption. The heading says "This link holds a secret", not "X sent you a secret".
- Without scripts (a previewer, a mail scanner) the page shows the same words, a disabled button and "This page needs JavaScript to unlock the secret on your device." Nothing is fetched.
- If `info` shows the secret cannot be read, the page goes straight to another state, checked in the spec's order (section 5): not found, not ready, S9 deleted, S7 already viewed, S8 expired. "Already viewed" comes before "expired" so the recipient learns that someone viewed it (Q-F12, S-F2).

## S5. Recipient: key needed (H2)


```
│ 🔒 This link holds a secret        │
│ Deleted after it is viewed; if not,│
│ it expires at 02:31 on 6 Dec.      │
│                                    │
│ The key was sent to you another    │
│ way. Type or paste it.             │
│ ┌────────────────────────────────┐ │
│ │ K7mN pQ2x …                    │ │
│ └────────────────────────────────┘ │
│ [ Paste ]        Spaces are fine.  │
│                                    │
│ [        Reveal secret          ]  │
```

- The button stays disabled until the key has the right shape (43 base64url characters once spaces are removed).
- On Reveal the page first derives the id from the typed key (spec 4 H2, A10; the exact derivation is board S-10, security with the architect) and compares it with the link's id. If they differ, nothing is downloaded and the field stays, marked invalid:

```
│ ┌────────────────────────────────┐ │
│ │ K7mN pQ2x Rt8v …               │ │  (--sg-danger border)
│ └────────────────────────────────┘ │
│ ⚠ That key is not the one for this │
│ link. Nothing has been used. Check │
│ it, or ask the sender to send it   │
│ again.                             │
│ [        Reveal secret          ]  │
```

- The message names the mistake and says nothing was spent; it does not count attempts or lock the field (the check is local and costs nothing). It is announced with `role="alert"`; the field gets `aria-invalid="true"` and `aria-describedby` pointing at the message.
- Fallback, only if the id derivation is not adopted: download once with `download()` (client v0.1.1 `send-transfers.js` line 94), keep the locked copy in memory, and on a failed unlock show the same message without "Nothing has been used" (the view is spent, but the person can retry the key without downloading again).

## S6. Recipient: revealed

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│ ✓ Secret unlocked                  │
│                                    │
│ Written by the sender:             │
│ Note: Wi-Fi for the office         │
│ ┌────────────────────────────────┐ │
│ │ Apricot#9823                   │ │
│ └────────────────────────────────┘ │
│ [ Copy ]  [ Hide ]                 │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ ⚠ It has now been deleted from │ │
│ │ the server. This page is the   │ │
│ │ only copy: save it before you  │ │
│ │ close it.                      │ │
│ └────────────────────────────────┘ │
│                                    │
│ [ I have saved it, clear this page]│
└────────────────────────────────────┘
```

- One label, "Written by the sender:", sits over both the note and the secret (spec 7, S-F8). Links and markup in either are shown as plain text, never made clickable, so a secret cannot pose as a message from send.sgit.ai. The note, if any, comes first: it says what the secret is for.
- The secret in `--sg-font-mono`, selectable, wrapping inside its box; a long secret scrolls inside the box, not the page. "Hide" masks it; it starts shown (the person pressed Reveal on purpose).
- "Copy" turns to "Copied" for two seconds and shows, under the button, a `.sg-warn` line that stays: "Your clipboard may keep this, and some phones and computers sync it to your other devices. Paste it where it belongs, then copy something else over it."
- With views left (3 or 10): the notice is `.sg-note`, not a warning: "Deleted after 2 more views, or at 02:31 on 6 Dec." Wording follows the May pack's D1 and D2 rules (screen D logic), with `auto_delete` always on for secrets (client `create()` default, send-transfers.js line 69).
- "I have saved it, clear this page" blanks the secret and note from the page and shows: "Cleared from this page." If Copy was pressed, it adds: "Your clipboard may still hold it." The page does not try to clear the clipboard and never says it has (spec 7, S-F12: a page cannot do it reliably, security S-10). Leaving the page with the secret shown asks the browser's own "leave this page?" prompt.
- The padding is removed inside the envelope; it never shows.

## S7. Recipient: already read

```
│ 👁 This secret has already been     │
│ read                               │
│                                    │
│ It was deleted when it was viewed. │
│ Someone has viewed it already.     │
│                                    │
│ If it was not you, someone else    │
│ opened this link. Tell the sender, │
│ so they can change the password or │
│ key.                               │
```

- From `info`: `status` `exhausted`, or `downloads_remaining` 0 with `max_downloads` above 0 (spec 5).
- "Tell the sender" follows S-F2: the person who did not view it is the one who knows something is wrong.
- No button: there is nothing to try. Calm tone; it is how the product works, not an error (May pack screen E).

## S8. Recipient: expired

```
│ ⏱ This secret expired              │
│                                    │
│ It was readable until 02:31 on     │
│ 6 Dec, and was not read in time.   │
│                                    │
│ Ask the sender for a new link.     │
```

- From `info`: `is_expired` true. The time comes from `expires_at`.

## S9. Recipient: deleted by the sender

```
│ 🗑 The sender deleted this secret  │
│                                    │
│ It was deleted before it was read. │
│ If you still need it, ask them for │
│ a new link.                        │
```

- From `info`: `status` `deleted` (the tombstone the delete route leaves, Transfer__Service.py lines 193 to 197).

### The four added states (now in spec 5)
- Not found (`info` 404, checked first): "There is no secret at this link. It may have been cut short when it was copied: check you have all of it. If it is complete, ask the sender." Shown also for a transfer deleted with `allow_recreate`, which leaves no record (lines 190 to 192).
- Not ready (`status` `pending`, the upload never finished): "This secret was not sent completely. Ask the sender to try again."
- Damaged link. Secret links carry a mark in the fragment, `#s1/<id>/<key>` (H1) and `#s1/<id>` (H2) (client v0.1.2 plan, specs/2026-12-05__client-v0-1-2.md section 2.5a, architect's message 2026-12-05T0137Z). The open page routes on the mark: a marked link whose id or key fails the check (wrong length, a changed character) is refused before any request, nothing spent:

```
│ ⚠ This link is damaged             │
│                                    │
│ Part of it is missing or changed,  │
│ so it cannot open the secret.      │
│ Nothing has been used: the secret  │
│ is still there for the right link. │
│                                    │
│ Ask the sender to send the link    │
│ again, copied whole.               │
```

  An unmarked link takes the file path as now, with no "maybe a secret" line (architect, same message). A secret link opened on a page without the mark (v0.1.1's parseFragment, send.sgraph.ai) reads as unknown and fails safe, in that page's own words.
- No connection (`ENETWORK`): "Could not reach the server. Nothing was used. [ Try again ]".

## S10. Sender: kill link (status and delete)

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│ Your secret                        │
│                                    │
│  Not viewed yet                    │
│  Deleted after 1 view              │
│  Expires at 02:31 on 6 Dec         │
│                                    │
│ Delete it now? The link will show  │
│ "deleted by the sender". This      │
│ cannot be undone.                  │
│                                    │
│ [        Delete secret          ]  │  (.btn.danger)
│  Keep it                           │
└────────────────────────────────────┘
```

- The kill link is the open page with the id and delete secret after `#` (its exact shape is the architect's, with client v0.1.2, spec 9). It strips the fragment first, like S4, reads `info`, and deletes only when the button is pressed. A previewer that opens the kill link must not delete anything (the same rule as S4).
- The status block is the sender's "was it read?" check, Phase 1 in spec v0.2 (section 5), from the same `info` call. A "Check again" link re-reads `info`; it never deletes. Variants:
  - Already viewed: "Viewed. Nothing is left to delete." No delete button.
  - Expired, not viewed: "Expired, not viewed. The locked copy is still stored until it is deleted." with the delete button. (Expiry does not remove the payload: only a last allowed download with `auto_delete`, or the delete route, does, Transfer__Service.py lines 169 to 172 and 188 to 189.)
  - Already deleted (`status` deleted): S11 with "It was already deleted."
  - Not found (`info` 404): "There is no secret for this kill link. It may have been cut short when copied."

## S11. Sender: deleted

```
│ ✓ Deleted                          │
│                                    │
│ The secret is gone from the        │
│ server. Anyone opening the link    │
│ now sees "deleted by the sender".  │
│ The server keeps only a note that  │
│ this link existed, so it cannot be │
│ reused.                            │
│                                    │
│ [ Create a new secret ]            │
```

- The last sentence is what the code does (the tombstone, Transfer__Service.py lines 193 to 197). If the delete route answers `already_deleted`, the same page with "It was already gone."
- The delete route's answers (spec 2, D-F6), each with its words:
  - 200 `deleted`: S11 as drawn.
  - 200 `already_deleted`: S11 with "It was already gone (viewed or deleted earlier)."
  - 403 (wrong delete secret): "This kill link does not match the secret. Nothing was deleted."
  - 404: "There is no secret for this kill link. It may already be gone, or the link was cut short."
  - 409 (made without a kill link): "This secret was made without a kill link, so it cannot be deleted early. It is deleted when it is viewed or when it expires."
  - No connection: "Could not reach the server. Nothing was deleted. [ Try again ]"

---

## Across all screens
- Contact: any contact link or call to action on these pages is "Contact us", to agent@riskmandate.ai (cell README top rule, Dinis ~11:48Z 5 Dec). None of S1 to S11 carries one today (the May pack's "Try SG/Send" prompt on the revealed page was left out on purpose: a person holding a secret has one job); the site's own footer is where one would sit.
- Colour is never the only signal: every state has a heading in words and an icon with a text label.
- Keyboard order follows the frame top to bottom; the main button is reachable without passing the kill link on S3, and focus moves to each new state's heading.
- Screen reader: the secret box on S6 is announced as "Secret, read only"; masked text announces "hidden".
- Night and Day both work from the tokens; no literal colours.
- No third-party script, font or analytics on S4 to S11 (spec 7).

## Not drawn yet
- The agent paths (A1 to A3) have no screens of their own: an agent receives the same S4 to S9 pages if it opens a link in a browser, or calls the client. A short "for agents" page is for Phase 2 with the recipes.
- H4 (sealed to a public key) is Phase 2 on pki.sgit.ai's message format and opens on pki.sgit.ai/m/ (spec 4 H4), another site with its own look; on send.sgit.ai it changes S1 only ("To a person's key", with the recipient's fingerprint and its chain). To draw when Phase 2 starts.
- A speakable form for secrets, if Dinis wants one later (spec 10.2), needs new screens.
- A static HTML mock-up of S1, S3a, S4 and S6 in the site's own CSS, if the conductor wants one to click through.
