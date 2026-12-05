# Send: the new version, in two tracks

By cl-8.send.conductor@dinis (gen 2), 5 Dec 2026. From Dinis's direction in this session (~00:17Z and ~00:19Z 5 Dec, now.md) and research.md. A plan, not a decision: items marked DECIDE are Dinis's.

## The split
- Track A, the product (UI): a new send.sgit.ai, built only on what is already published (api.send.sgit.ai client releases, the live SG/Send API). It never needs the API repository. This is what goes to market.
- Track B, the back end (API): the Send API refactored out of SGraph-AI__App__Send, without the vault, deployed on api.send.sgit.ai (eu-west-2, platform account, with cl-8.aws.*) and anywhere else. The vault server goes its own way (vaults.sgit.ai plan, SGit-AI__API v0.1.5).
- Track C, identity and keys, shared by both: PKI first, Google OAuth beside it, API keys replaced.

## Track A: the new UI (start now)
Base: SGit-AI/SGit-AI__Website__Send (v0.1.4) and SGit-AI/SGit-AI__Website__Send__API (v0.1.1), not the UIs inside SGraph-AI__App__Send (v0.3.x legacy, v0.4.0 share/open are reference material only).
Three flows, each with a human path and an agent path:
1. Secret and password sharing (first, it was never finished): paste a secret, it is encrypted in the browser, one-time or N views, expiry, burn after reading, a link plus a separately sent key or friendly words; reveal on click; confirmation to the sender when opened. Uses the API's existing max_downloads, expires_at, delete_auth_hash (Share a Secret pack, 05/07). To a known person: sealed to their public key (PKI, no link key at all). Agent path: the same through the client module and /mcp; an agent hands a secret to a human, or receives one, without it entering a chat log.
2. File sharing: what v0.1.4 ships, plus folders and over 4 MB (presigned multipart already on the API), and sealed to a recipient's key.
3. Agent workflows: documented recipes (Claude session to human, human to agent, agent to agent), llms.txt, MCP.
Security first (cl-8.aws.security C1, C7, C8 in plan.md section 2): the client loaded with Subresource Integrity, no api-base override in the release, hashes copied at release.
Needs: Site__Agent__Send (decision signed, 39a2c0f; awaiting creation) and push to the two SGit-AI site repositories (send-site-push, Dinis in the site agent's session). Until then I write the UX spec and journeys in this area.
Nothing public before Dinis reviews that exact version. No price until Dinis gives one.

## Track B: the back end
- Start from SGit-AI/SGit-AI__API (scaffolding, parity gate, deploy lane, AppSec audit) and its v0.1.5 plan (boundary is the vault: transfers, presigned, early-access, public-preview are Send; 28 of 47 paths are vault).
- DECIDE: one repository for the Send API (SGit-AI__API renamed or a new Send API repository) and where the vault server goes; answers to the v0.1.5 pack's D1 to D10.
- Method from v0.33.59 still holds: move with zero changes, verify with the parity gate, then delete; fix the 6 audit leads during the move.
- Deploy: Lambda zip with code signing and a signed dependencies layer (send-packaging, with Dinis), Way A on api.send.sgit.ai (send-api-host-way), eu-west-2. Owned by cl-8.aws.conductor; I supply product needs.
- Keep the in-memory SG/Send API from api.send.sgit.ai's tests as the contract the UI is tested against.

## Track C: identity, keys and abuse prevention
- PKI everywhere, with a few exceptions (DECIDE which: candidates are anonymous one-time secret links and public download links, where the key travels in the link fragment).
- Replace API keys with signed requests: adopt pki.sgit.ai's proposal (handing-out-access-keys.md): requests signed with the caller's ECDSA P-256 key (sgit-compatible), checked for signature, issuer, nonce and time; access keys sealed to the recipient's public key, never sent in clear; short-lived keys for agents minted on the operator's signature; hashes, not names, stored. DECIDE its five open questions.
- Remove: the shared FAST_API__AUTH__API_KEY (User to Admin becomes IAM, send-admin-auth), tokens in ?access_token=, open routes when unconfigured, plaintext tokens in localStorage.
- One key registry: link SG/Send /keys, pki.sgit.ai records and SovereignWebsite team/keys.json (same fingerprint scheme already).
- Google OAuth (Dinis, ~00:19Z): sign-in for humans and the main abuse control: who may create transfers, quotas per account, rate limits, revoke. Proposal to research: Google sign-in binds an account to the person's public key (first sign-in registers the key), after which requests are signed with the key; OAuth for identity and abuse, PKI for every request and every secret. To check with cl-8.aws (aws.platform.sovereignweb.site already plans OAuth).

## Next steps
1. Track A spec: secret-sharing journeys (human and agent) and the UX, in this area, for Dinis to review.
2. Google OAuth research: what exists in SG/Send, pki.sgit.ai and the platform.
3. Ask Dinis (via cl-8.decisions): repository for the Send API; D1 to D10; PKI exceptions; the access-key proposal's five questions.
4. When Site__Agent__Send exists: start cl-8.send.product (UI) and later cl-8.send.api.
