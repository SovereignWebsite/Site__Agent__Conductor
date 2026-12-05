# Screens S1 to S11: secret sharing on send.sgit.ai (designer draft v0.1)

By cl-8.send.designer@dinis (gen 1), 5 Dec 2026, for board item S-3 and the spec `../../cell/specs/2026-12-05__secret-sharing.md` (v0.1, owner cl-8.send.conductor). A design draft for the cell, not a decision: nothing here is built or published, and the words on the screens are proposals for Dinis to change (spec 9.4, brand words, is still open).

Starting points, each read by clone on 5 Dec:
- May pack wireframes: the-cyber-boardroom/SGraph-AI__App__Send dev 522192c, `team/roles/dev/reviews/05/07/share-a-secret/03-ux-wireframes.md` (screens A to I). Kept: Secret tab beside File, 1 view and 24 hours as defaults, radio choices not drop-downs, monospace secret, calm "already viewed" page that asks "was this intercepted?", the kill link kept apart from the share link. Changed: no reading on page load (spec 6.1), a phone-sized frame, states the pack lacked.
- The live look: SGit-AI/SGit-AI__Website__Send 063bef9 (site v0.1.4). Colours only from `website/assets/themes.css` tokens (Night, teal `--sg-accent` on navy, is the default; Day the same teal on white). Buttons `.btn`, `.btn.secondary`, `.btn.danger`; notes `.sg-warn`, `.sg-note`; system font, `--sg-font-mono` for anything secret (`website/assets/site.css` lines 2 to 9, 98 to 120). The open page already waits for a button press before downloading (`website/assets/app/open.js` lines 25 to 46): the secret pages follow the same habit.
- What the server can say: `Transfer__Service.get_transfer_info` (SGraph-AI__App__Send 522192c, `sgraph_ai_app_send/lambda__user/service/Transfer__Service.py` lines 127 to 140) returns `status` (`pending`, `completed`, `exhausted`, `deleted`), `download_count`, `max_downloads`, `downloads_remaining`, `expires_at`, `is_expired`; an unknown id answers nothing (404). Every recipient state below comes from that one call, without spending a view.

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
│ ( ) Words to say aloud             │
│                                    │
│ ┌────────────────────────────────┐ │
│ │ Readable once, for 24 hours,   │ │
│ │ then deleted.                  │ │
│ └────────────────────────────────┘ │
│ [      Create secret link       ]  │
│                                    │
│ Locked on this device before it    │
│ is sent. The server cannot read it.│
└────────────────────────────────────┘
```

Behaviour:
- Defaults need no touch: 1 time, 24 hours, one link (spec 3.3, 9.1). The summary box restates the choices in one sentence and changes as they change; it is the line people read.
- "Words to say aloud" sets 1 time and 1 hour and locks both, with the line "Words can be guessed by someone with time, so they last one hour and one reading." (spec H3; client note in send-friendly.js, as the spec quotes it).
- "A link, and the key apart": the button reads "Create link and key".
- The secret field: `autocomplete="off"`, `autocorrect="off"`, `autocapitalize="off"`, `spellcheck="false"`, so a phone keyboard does not learn or suggest the secret; font size at least 16 pixels, as iOS Safari zooms the page into smaller fields (the site's textarea is `--sg-fs-small`, `site.css` line 101; the secret field overrides it). "Hide" masks the text while typing and becomes "Show".
- The secret and the note are never written to storage, the address bar or logs (spec 7). After creation both fields are cleared; on failure they stay (in the page only) so the person can retry.
- If no access token is set, a `.sg-warn` box sits above the tabs (wording from the live page, `website/pages/index.html` line 8): "Beta: creating a secret needs an access token. Set one in Settings. Opening a secret needs nothing." See review point 1: this may block H1 for most people.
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
│ │ https://send.sgit.ai/s/#Xk3mP… │ │
│ └────────────────────────────────┘ │
│ [ Copy link ]  [ Share… ]  [ QR ]  │
│                                    │
│ Readable once, until 02:31         │
│ tomorrow (6 Dec). Then deleted.    │
│ They will see a "Reveal" button;   │
│ nothing is used until they press   │
│ it.                                │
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
│ │ https://send.sgit.ai/s/#a3f8c1 │ │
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

- The key (43 characters, base64url, from `exportKey`) is shown in groups of four for reading aloud; the copy button copies it without spaces, and S5 accepts it with or without spaces. Upper and lower case matter, which is hard by voice: review point 3.

### S3c. Words to say aloud (H3)

```
│ ✓ Say these words to them          │
│                                    │
│      river-cloud-3847              │
│                                    │
│ [ Copy words ]                     │
│ They open send.sgit.ai, choose     │
│ "I have words", and type them.     │
│ Readable once, in the next hour    │
│ (until 03:31).                     │
│ Say them; do not write them in the │
│ same chat as what they unlock.     │
│                                    │
│ (kill-link box and Done as S3a)    │
```

- The words in `--sg-font-mono`, at `--sg-fs-xl`, so they can be read across a desk.

## S4. Recipient: before reading (the holding page)

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│                                    │
│ 🔒 This link holds a secret        │
│                                    │
│ It can be read 1 time.             │
│ It expires at 02:31 on 6 Dec       │
│ (in 23 hours).                     │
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

- On load the page calls only `info` (spec 6.1, acceptance 10.1). With 3 or 10 views it reads "It can be read 3 more times. Revealing it here uses one." With no expiry the expiry line is left out (May pack screen D logic).
- No sender's name: the server does not know it, and the note is inside the encryption. The heading says "This link holds a secret", not "X sent you a secret".
- Without scripts (a previewer, a mail scanner) the page shows the same words, a disabled button and "This page needs JavaScript to unlock the secret on your device." Nothing is fetched.
- If `info` shows the secret cannot be read, the page goes straight to S7, S8, S9 or the "not found" state (S7 to S9 notes below), in this order: deleted, already read, expired. Order from the server's own checks: `get_download_payload` refuses `exhausted` before it checks expiry (Transfer__Service.py lines 146 to 158); `deleted` is a separate status the download route does not serve.

## S5. Recipient: key or words needed

### S5a. Key entry (H2: the link has no key)

```
│ 🔒 This link holds a secret        │
│ It can be read 1 time; expires at  │
│ 02:31 on 6 Dec.                    │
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

- The button stays disabled until the key has the right length and characters (43 base64url characters once spaces are removed), so a typo in length costs nothing.
- A key of the right shape but wrong spends the view, because `receive()` downloads before it can try the key (client v0.1.1 `send-transfers.js` lines 161 to 171). The design asks the page to download once with `download()` (line 94), keep the locked copy in memory, and on a failed unlock say "That key does not open this secret. Check it and try again." with the field still there, never downloading again. Review point 2.

### S5b. Words entry (H3: from "I have words" on the home page, or `/open/`)

```
│ Type the words you were given      │
│ ┌────────────────────────────────┐ │
│ │ river-cloud-3847               │ │
│ └────────────────────────────────┘ │
│ [           Find it             ]  │
```

- Words give the transfer id (send-friendly.js, spec section 2), so "Find it" asks only `info`, then shows S4. Wrong words find nothing and spend nothing: "No secret for those words. Check the spelling, or ask for them again."
- Accepts spaces or hyphens and any case, normalised before the id is derived (to confirm with dev against the client's own token format).

## S6. Recipient: revealed

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│ ✓ Secret unlocked                  │
│                                    │
│ Note from the sender               │
│ "Wi-Fi for the office"             │
│                                    │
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

- The note, if any, comes first: it says what the secret is for. It is shown as plain text (escaped), labelled as the sender's words.
- The secret in `--sg-font-mono`, selectable, wrapping inside its box; a long secret scrolls inside the box, not the page. "Hide" masks it; it starts shown (the person pressed Reveal on purpose).
- "Copy" turns to "Copied" for two seconds and adds: "Your clipboard keeps it until you copy something else."
- With views left (3 or 10): the notice is `.sg-note`, not a warning: "2 more readings left, until 02:31 on 6 Dec." Wording follows the May pack's D1 and D2 rules (screen D logic), with `auto_delete` always on for secrets (client `create()` default, send-transfers.js line 69).
- "I have saved it, clear this page" blanks the secret and note from the page and shows: "Cleared. Nothing of it is left on this page." Leaving the page with the secret shown asks the browser's own "leave this page?" prompt.

## S7. Recipient: already read

```
│ 👁 This secret has already been     │
│ read                               │
│                                    │
│ It could be read 1 time, and that  │
│ has happened.                      │
│                                    │
│ If it was not you, someone else    │
│ opened this link. Tell the sender, │
│ so they can change the password or │
│ key.                               │
```

- From `info`: `status` `exhausted`, or `downloads_remaining` 0 with `max_downloads` above 0.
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

### States the spec does not list (added; see review point 4)
- Not found (`info` 404): "There is no secret at this link. It may have been cut short when it was copied: check you have all of it. If it is complete, ask the sender." Shown also for a transfer deleted with `allow_recreate`, which leaves no record (lines 190 to 192).
- Not ready (`status` `pending`, the upload never finished): "This secret was not sent completely. Ask the sender to try again."
- Damaged link (the key in the link has the wrong shape): "This link is damaged: part of it is missing. Ask the sender to send it again." Checked before any download.
- No connection (`ENETWORK`): "Could not reach the server. Nothing was used. [ Try again ]".

## S10. Sender: kill link (status and delete)

```
┌────────────────────────────────────┐
│ send.sgit.ai                       │
├────────────────────────────────────┤
│ Your secret                        │
│                                    │
│  Not read yet                      │
│  1 reading allowed                 │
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

- The kill link opens this page; it reads `info` first and deletes only when the button is pressed. A previewer that opens the kill link must not delete anything (the same rule as S4).
- The status block is the sender's "was it read?" check (spec Phase 2), here at no extra cost because it is the same `info` call. Variants:
  - Already read: "Read. Nothing is left to delete." No delete button.
  - Expired, not read: "Expired, not read. The locked copy is still stored until it is deleted." with the delete button. (Expiry does not remove the payload: only a last allowed download with `auto_delete`, or the delete route, does, Transfer__Service.py lines 169 to 172 and 188 to 189.)
  - Already deleted: goes straight to S11.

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
- If the delete is refused (`auth_mismatch`, 403): "This kill link does not match the secret. Nothing was deleted."

---

## Across all screens
- Colour is never the only signal: every state has a heading in words and an icon with a text label.
- Keyboard order follows the frame top to bottom; the main button is reachable without passing the kill link on S3, and focus moves to each new state's heading.
- Screen reader: the secret box on S6 is announced as "Secret, read only"; masked text announces "hidden".
- Night and Day both work from the tokens; no literal colours.
- No third-party script, font or analytics on S4 to S11 (spec 7).

## Not drawn yet
- The agent paths (A1 to A3) have no screens of their own: an agent receives the same S4 to S9 pages if it opens a link in a browser, or calls the client. A short "for agents" page is for Phase 2 with the recipes.
- H4 (sealed to a public key) is Phase 2: it changes S1 ("To a person's key") and S4 (no key in the link; "Unlock with your key"), to draw once the PKI path is chosen.
- A static HTML mock-up of S1, S3a, S4 and S6 in the site's own CSS, if the conductor wants one to click through.
