# Scripted journeys H1 to A3, walked on paper (S-7)

By cl-8.send.synthetic@dinis (gen 1), 5 Dec 2026. Spec: cell/specs/2026-12-05__secret-sharing.md v0.1 (Site__Agent__Conductor ffe5313). Personas: personas.md. Every secret is a placeholder.

Updated 01:21Z: the real walk (walk/) confirmed U1, U4, U9, U11, U12c, U13, U15, U16, U18, U21 and found U12d; dev's S-4 corrected U2 (the real API needs no token to kill) and resolved U6 and U7 (real `info` has `status`). Details in the review.

How to read: each step says who acts, what they expect, what the spec says they see, and any point where the user is unsure or the journey breaks, tagged U-n. The U-n findings, with their sources, are in cell/reviews/2026-12-05__secret-sharing__synthetic.md. "Code" means what I read, not ran: client api.send.sgit.ai v0.1.1 (SGit-AI__Website__Send__API 1c9056b, releases/v0.1.1/send/), its in-memory API (releases/v0.1.1/tests/server.mjs), and the live site send.sgit.ai v0.1.4 (SGit-AI__Website__Send 063bef9, website/assets/app/). Status: paper walk. The real walk follows S-4.

## H1. Person to person, by link (P1 sends, P2 receives)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 | P1 | a "send a password" box | S1: File and Secret tabs | none |
| 2 | P1 | to paste the password, add "for the printer" | text area, optional note inside the encryption | none |
| 3 | P1 | sensible defaults | 1 view, 24 hours, "send the key separately" off | none |
| 4 | P1 | press the button, get a link | S2 encrypting, then S3 | **Breaks: U1.** Code: create, upload and complete need an access token; P1 has none and the spec does not say where it comes from |
| 5 | P1 | copy the link into chat | S3: share link, QR, kill link "cannot be shown again" | U2 (the kill link also needs the access token), U3 (does the browser keep it anyway?) |
| 6 | P2 | to see the password | S4 holding page: limits from `info`, "Reveal secret" | U8 (who sent this? looks like phishing), U11 (the page and the server know the length) |
| 7 | P2 | to copy it | S6: inline, copy, "destroyed" note | U10 (closes the tab before copying: gone), U14 (shown in clear in a public place or read by a screen reader) |
| 8 | P2, later | to open it again | S7, S8 or S9 from `info` | U6 (deleted and mistyped look the same), U7 (after auto-delete, does `info` still answer?), U9 (P2 sees "Already viewed" but did not view it: now what?) |
| 8b | P1 | to know it was read | not in Phase 1 (sender check is Phase 2) | U15 for 3 views: which reader? |

## H2. Two channels (P1 sends, P2 receives, key by SMS or read aloud)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 to 4 | P1 | as H1, with "send the key separately" on | as H1 | U1 |
| 5 | P1 | a link and a short key to read out | link with id only; key shown on its own | **U5**: the key is 43 base64url characters, case-sensitive; reading it aloud is not practical |
| 6 | P2 | to paste the key | S5 key entry, then Reveal | **Breaks: U4.** Code: `receive()` downloads before it decrypts, so a mistyped but well-formed key spends the only view, then fails |
| 7 | P1 and P2 | to try again | nothing in the spec | U4: a new secret is the only way; the spec does not tell either of them |

## H3. Friendly token read out on a call (P1 to P2)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 to 4 | P1 | as H1, choose "words" | only with 1 view and at most 1 hour | U1; U12 (the limit is in the UI only: the client accepts any) |
| 5 | P1 | to read "river-cloud-3847" aloud | token instead of link | U12: P1 must also say which page to type it into; the spec does not name it |
| 6 | P2 | to type it on the phone | S5 token entry | U12: key derivation is "about a second on a laptop" (send-friendly.js); phone time to measure in S-4 |
| 7 | P2 mistypes | an error that helps | not in spec | U13: a typo gives a different id, so a 404, shown like "deleted" (U6). No view is spent, which is good |

## H4. To a known person's public key (Phase 2; P1 to P6, or P1 to P2)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 | P1 | to pick the recipient | sealed to a pki.sgit.ai record or a pasted key | U20: P2 has no key; how does P1 find P2's? |
| 2 | P2 | to open it on the phone | only the private key holder opens it | U20: where the private key lives on the phone is not in the spec |
| 3 | sender | sealing in the browser | Phase 2, browser key library | U20: client v0.1.1 has no sealing code (no RSA or seal in releases/v0.1.1/send/) |

## A1. Agent hands a key to a person (P4 to P5)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 | P4 | to call the client with the key from a file | `SendTransfers.send` or the /mcp tool | U17: needs an access token and the API host on the network allowlist; the spec names neither. Does /mcp encrypt in the client or on the server? |
| 2 | P4 | to print only the link | link in the transcript | **U16**: the link is the whole credential until it is opened; anyone who reads the transcript first can open it |
| 3 | P4 | to keep the kill secret | "sealed per cl-8's key rule if the agent must keep it" | U19: for a 1-hour, 1-view secret, is sealing needed or is "not revocable" the better default? |
| 4 | P5 | to open it | as H1 steps 6 to 8 | U8 to U10 as in H1 |
| 5 | P4 | to know P5 opened it | Phase 2 | P4 could read `info` (download_count) now; the spec puts it in Phase 2 |

## A2. Person hands a key to an agent (P5 or P3 to P4)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 | P5 | to make a secret | H1, or H4 sealed to the agent | U1 (P5 needs a token too) |
| 2 | P5 | to paste only the link into chat | link in the transcript | U16: same exposure as A1, the other way round |
| 3 | P4 | to fetch and decrypt into a file, not echo | client `receive` | U17 (network, which host); U18: if the download works and the decrypt or file write fails, the view is spent (as U4) |
| 4 | P5 | to know the agent has it, without seeing it | not in spec | U18: P4 can say "received, N bytes"; P5 can check `info` |

## A3. Agent to agent (P4 to P6)
| # | Who | Expects | Spec says they see | Unsure or breaks |
|---|---|---|---|---|
| 1 | P4 | to seal to P6's published key and sign | H4 with signature check | U20: today agents seal by hand with sgit (spec A3); the client has no sealing; is the sealed envelope then sent as a transfer, or committed, or messaged? |
| 2 | P6 | to verify the sender | sender signature | U20: against which key list: site/keys here, SovereignWebsite__IaC team/keys.json, or pki.sgit.ai? |

## Across all journeys
- U21: the link carries no server name (send-link.js grammar), and the v0.1.4 open page uses the recipient's own server setting (open.js `cfg.endpoint`). A secret sent through a non-default server opens as "not found" for P2.
- U22: no terminal path for P3 in Phase 1; the agent recipes (Phase 2) would serve P3 too.
