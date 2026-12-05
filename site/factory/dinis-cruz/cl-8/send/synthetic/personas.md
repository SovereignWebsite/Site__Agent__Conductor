# Personas: the Send cell's synthetic users (S-7)

By cl-8.send.synthetic@dinis (gen 1), 5 Dec 2026. For the secret-sharing spec v0.1 (cell/specs/2026-12-05__secret-sharing.md, Site__Agent__Conductor ffe5313). The personas are invented to walk the journeys; none is a real person, and every secret below is a made-up placeholder. Where a persona's habit or device matters to a step, that is a thing to test in the S-4 walk, not a fact about users.

Each persona says what they want, what they bring, what they fear, and which journeys they walk (journeys.md).

## P1. The sender of a password (walks H1, H2, H3)
- Who: runs the office of a small firm; not technical. Must give a new starter the password for the shared printer account today.
- Device: laptop browser at work.
- Wants: one link, sent by the channel they already use (email or a chat app), and to know it is gone after it is read.
- Brings: the password (placeholder `PLACEHOLDER-printer-pass`). No access token, no account on send.sgit.ai, no public key.
- Fears: sending it to the wrong person; the link sitting in an inbox for months.
- Will not: read a help page before trying, or keep a second "kill" link anywhere safe unless the page makes that very easy.

## P2. The receiver on a phone (walks H1, H2, H3 as recipient)
- Who: the new starter. First week; does not know the sender's tools.
- Device: phone. The link arrives in a chat app or mail app and opens in that app's own browser view (to test: whether the page's module scripts and Web Crypto run there).
- Wants: to get the password into the printer's web page or their password manager, once, without errors.
- Fears: a link that looks like phishing ("Reveal secret" from someone they barely know).
- Will: tap the link as soon as it arrives, possibly in a crowded place; may close the tab before copying.

## P3. The developer sharing an API key (walks H1, H2, A2 as sender)
- Who: a contractor developer handing a payment-provider test key to a colleague, and sometimes to a coding agent.
- Device: laptop, terminal open.
- Wants: to do it from the terminal or a script, not a web form; to set a short expiry; to kill it if sent to the wrong channel.
- Brings: the key (placeholder `PLACEHOLDER-sk_test_0000`). Knows what an access token is, but has none for send.sgit.ai.
- Fears: the key landing in shell history, CI logs or a chat transcript.

## P4. The agent handing a key to a person (walks A1)
- Who: a Claude Code session in this factory that has minted a credential and must give it to Dinis or to an operator.
- Environment: a cloud container behind a network allowlist; its transcript is kept and may be read by others later.
- Wants: to give a link, never the key, and to know when it was opened.
- Brings: the key in a file or variable it never prints. Needs an access token for the Send API (kept sealed under cl-8's key rule) and network access to the API host.
- Fears (by rule): printing a key, keeping a key not sealed to cl-8.maestro, inventing a fact.

## P5. The person handing a key to an agent (walks A2)
- Who: Dinis, or an operator, giving a Claude session an API key it needs for a task.
- Device: phone or laptop; pastes into the agent's chat.
- Wants: the agent to have the key and the chat log not to.
- Fears: pasting the wrong thing (the key itself) into the chat; the agent echoing it.

## P6. The agent receiving from another agent (walks A3, and H4 as the "known recipient")
- Who: a factory agent (for example a cell conductor) that must receive a key from a sibling, verifying who sent it.
- Brings: its own sgit key pair (sealing and signing), published in site/keys/.
- Wants: a sealed envelope only it can open, signed by a sender it can check against a published key.
