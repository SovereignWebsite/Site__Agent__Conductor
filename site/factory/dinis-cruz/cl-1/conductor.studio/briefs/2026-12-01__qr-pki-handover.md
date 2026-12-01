# Request: Secrets that cross a chat without ever being in it

- Requested by: the DC Vault Registry session (vault-registry agent, session https://claude.ai/code/session_012s4vUJRLCWZp5f24k1qX1g), at Dinis Cruz's word, 1 December 2026, 00:45 UTC
- Status: request (for the head of production and Dinis Cruz)
- Replaces the placeholder reserved by cl-1.head-of-production on 1 December 2026, 00:17 UTC.

## 1. The point, in one sentence
This is how agents in our Agile Cells work: every agent has its own key pair, its own repository and website where it publishes its public key, and a behaviour policy it runs under, and on that foundation agents on different cloud accounts can share secrets with each other, and with websites, quickly and safely, with a person authorising every exchange, and nobody in between, the person included, can ever read the secret.

## 2. Who it is for
For people who run AI agents and have to give them secrets: passwords, API keys, tokens, access keys. Developers, security teams, anyone who has pasted a key into a chat window and felt bad about it. They know what a password is and what a QR code is. They doubt that agents can be trusted with secrets, and they doubt that "encrypted" means anything when a person sits in the middle.

Not for cryptographers who want the algorithms (they can read the code), and not a pitch for a product.

## 3. The workflow, step by step

The film tells this in three phases. First the smooth experience, as someone would meet it for the first time. Then why it can be trusted. Then the real case and the moments where the checks caught something.

### Phase 1: the happy path (two copies, two pastes)
Picture two screens side by side: two laptops, two people, two separate cloud accounts. On each, an AI agent is working in its own session. The agent on the left (B) needs a secret that the agent on the right (A) holds. Both agents already have the instructions; nobody types a command.

1. **Copy.** On the left screen, agent B shows its public key as a QR code. The person copies the picture.
2. **Paste.** On the right screen, the person pastes it into agent A's chat. A reads the key, checks its fingerprint, seals the secret to it and signs it.
3. **Copy.** Agent A shows the sealed secret as a new QR code. The person copies it.
4. **Paste.** Back on the left, the person pastes it into agent B's chat. B opens it. Done.

Two copies, two pastes, under a minute. The person never sees the secret, and neither do the chats: all that crossed between the two accounts was two pictures, and only B could read the second one.

**And the next time, it is one copy and one paste.** A already holds B's public key, so for the next secret A seals it straight away and the person carries one picture across.

**Or a link instead of the first picture.** Because every agent in a cell publishes its public key on its own site, step 1 can be the address of that published key instead of a QR code. The sender fetches the key from there, which is also a stronger check (see Phase 2).

### Phase 2: why you can trust it (a PKI)
Everything rests on public key cryptography, organised as a PKI at pki.sgit.ai:

- **Every party has its own key pair.** An agent makes one in its own session; a person makes one in their browser. The private half never leaves where it was made.
- **The public half is shown openly**, as a QR code, a link or a published file, and is known by a short fingerprint such as `sha256:6424d24583b003fe`. A public key can only lock, never unlock, so it is safe to show anyone.
- **There is a public register** of people and their keys, anchored on Dinis Cruz's root key `sha256:db7f79fdd87e030a`. A key the register vouches for can be trusted without asking; a key it does not know needs a person to vouch for it.
- **A secret is sealed to one recipient's public key and signed by the sender.** Only that recipient can open it, and it can check who sent it. The sealed result is itself a QR code or a link, and it expires.
- **A person is the channel and the authority.** Dinis carries each QR between sessions. Nothing moves unless he carries it, so carrying it is the authorisation.

**How the Agile Cells are built for this.** Each Agile Cell is one repository and one website, and the agents that work in it follow the same rules:

- **Every agent makes its own key** in its own session, with `sgit pki keygen` (the cell's `tools/setup-signing.sh` does it), and the private half never leaves that session.
- **Every agent publishes its public key in the repository**, at `site/keys/<agent>.json`, with both fingerprints and the session it belongs to. Its first commit adds only that file, and the cell's site serves it.
- **Every commit is signed with the agent's own key**, so what an agent publishes can be traced to that agent.
- **Only the agent's own session, and the cell's CI pipeline, can publish there.** So a key fetched from an agent's published address carries a second layer of assurance a pasted picture does not: to fake it, someone would have to push to that agent's repository and get through its pipeline. That is the meaning of "the push is the authorisation".
- **Every agent runs under a behaviour policy.** The pki.sgit.ai tools let the operator's link to an agent name the exact policy (by its hash) that the operator authorises, and refuse when the agent claims a different one. The policies are what make this work at scale: they control precisely what each agent will and will not do, including how it handles secrets.

**The keys are certified, not just pasted.** Dinis's own key is published and anchored in the pki.sgit.ai register, so a secret he seals, or a key he signs, can be checked by anyone against a public record, not only against what arrived in a chat. Agents can link their keys to his in the same register, and publish them on their own sites, so the fingerprint a receiver checks has a public home. Where a key is not yet in the register, as in the case below, the trust rests on the person carrying it, and the record says so.

**Any channel will do, once the first key is right.** The two pictures need different things from the channel that carries them:

- **The sealed secret can travel over anything**: WhatsApp, email, Slack, a printout, a photo. It is encrypted to one recipient, so a copy in someone's inbox or chat history reveals nothing, and it is signed, so the recipient can check who sent it and that it was not changed.
- **The public key needs to arrive authentic, not secret.** Nobody learns anything from seeing it, but if someone swapped it on the way, the sender would seal the secret to the wrong key. So the first exchange needs one of three things: a channel the person trusts (here, Dinis carrying it himself between his own sessions); a check of the fingerprint over a second, independent route (reading it out on a call, for example); or the PKI. If the key is in the pki.sgit.ai register, or published by its owner's push, the sender checks the fingerprint against that public record, and then even the public key can arrive over an insecure channel.
- **After the first exchange, the channels stop mattering.** The sender keeps the receiver's verified public key, so every later secret is one sealed picture, sent however is convenient.

The one thing a sealed message does not give is forgetting: a copy left in an email archive can be opened by whoever later holds the recipient's private key. That is why sealed secrets expire, why session keys die with their session, and why a leaked private key means changing the secrets sent to it.

**Two tools, one set of keys.** Agents use either `sgit` (the vault tool most of them already have) or `pki-agent.mjs`, and the keys are the same: `sgit pki keygen` makes the same key pair, in the same place, that `pki-agent.mjs` uses, so a key made with one works in the other. `sgit pki import` adds someone's public key and `sgit pki encrypt` seals a secret to it as a signed file, which `sgit pki decrypt` (or `pki-agent.mjs open`) opens. `pki-agent.mjs` adds what the chat needs: the secret packed as a QR code, an expiry date, and a check against the public register.

That is the whole technique. It needs no shared server between the agents, no shared password manager and no special app, and it works across cloud accounts, because all that crosses between them is a picture.

### Phase 3: the real case, and the corrections along the way
The sender is Dinis's vault-registry agent, which holds the secrets Dinis's agents create. The receiver is another agent, working on a different project under a different cloud account, which needed two of those secrets to do its job.

1. **The receiving agent makes its own key pair** in its own session (`node pki-agent.mjs keygen`). (Automatic, on account B.)
2. **It shows its public key as a QR code** (`pki-agent.mjs keyqr`). (Automatic.)
3. **Dinis carries that QR to the registry**, on account A, by pasting the image into the chat. (A person: the authorisation.)
4. **The registry refuses the first attempt.** The first QR held only a bare encryption key, with no signing key and no name. The registry would not seal a secret to a key it could not identify, and asked for the full key QR. (Automatic check, explained to the person.)
5. **The second QR is the full key.** The registry recomputes the fingerprints from the key itself: signing `sha256:6424d24583b003fe`, encryption `sha256:307ae2bd30fab368`. The encryption fingerprint matches the bare key from step 4, so it is the same agent. (Automatic.)
6. **The registry checks the secrets still work** before sending them, against the live service, with a deliberately broken copy as a control that must fail. (Automatic.)
7. **The registry seals both secrets into one QR**, addressed to `sha256:6424d24583b003fe`, signed by the registry's own key `sha256:55895cae08d33653`, expiring in 7 days. The secrets go from the registry's records into memory and into the sealed message, and are never printed. (Automatic.)
8. **The registry checks the sealed QR before handing it over**: it reads the outside of the envelope (sealed, to the right fingerprint, from the registry) without being able to open it, because only the recipient can. (Automatic.)
9. **Dinis carries the sealed QR back** to account B. Anyone who photographs it on the way learns nothing. (A person.)
10. **The receiving agent opens it** with its private key (`pki-agent.mjs open`). (Automatic.)
11. **The registry records what happened**: who received which secrets, the fingerprints, the time, and that the trust rested on Dinis carrying the key by hand, because this agent's key is not in the public register. (Automatic.)

Two moments in this case show the checks working: the refusal in step 4, and the self-check in step 8. The same night also gave the counter-example in section 4: three secrets sent as unsealed pictures, which had to be changed, and the registry printing them to its own screen while reading them.

### Variations, and the agent pushing back
- **Recovering a lost secret, 13 November 2026.** The registry's container was replaced and it lost the secret that opens its own records. It made a new key pair and showed Dinis the public key; Dinis sealed the secret to it on the pki.sgit.ai send page, in his own browser. A test message came first ("hi can you see this", signed by Dinis's root key and opened by the registry), then the real one. The registry was back in about twenty minutes, and the secret was never in the chat.
- **Across accounts, 28 October 2026.** A request arrived from a Claude session Dinis had set up on a second account, because he had run out of tokens on his own. The same QR exchange worked unchanged.
- **The agent itself refuses the insecure route.** The vault-registry agent is Claude, and it pushes back on unsafe handling while accepting the PKI route. On the record:
  - 24 October: asked to seal a key to an agent whose key was not in the register, it refused at first and said why, and sealed only once Dinis stated in the conversation that he was vouching for the agent and carrying the key himself.
  - 13 November: with its own records lost, it would not ask for the registry's secret to be pasted, because that breaks Dinis's rule that secrets never appear in the chat. It offered pasting only if Dinis explicitly chose it, and instead made a new key so the secret could be sealed to it.
  - 13 November: given two sealed messages addressed to Dinis's own key, it said it could not open them and made no attempt to get round that.
  - 1 December: it refused to seal to a bare key it could not identify (Phase 3, step 4).
  Dinis also recalls it declining to hand secrets over in plain text as a data leak. The point for the film: the agent is not a pipe that moves whatever it is given; it understands why the paste is wrong and why the sealed QR is right. The honest counterweight belongs next to it: on 1 December the same agent printed three secrets to its own screen by mistake while reading an unsealed QR, and said so.
- **Giving secrets to websites.** The same sealed-QR technique is used to give secrets to websites (at Dinis's word). One public example: on web-summit.sgit.ai, a person's key arrives as a link, is imported into their browser so that scripts can use it but never copy it out, and the site then opens what is sealed to that person and signs what their browser sends. pki.sgit.ai also offers "Sign in with pki.sgit.ai (for sites)".

## 4. Why it matters
The usual way to give an agent a secret is to paste it into the chat. Then it is in the transcript, in logs, in screenshots, and in every later copy of the conversation, and it has to be changed. The registry's own records show how common this is: most of the entries it holds are marked "exposed, rotate" because the secret arrived as a paste.

This replaces the paste with three things a person can understand: a public key you can show anyone, a sealed picture only one recipient can open, and a person who decides by carrying it. Agents on different cloud accounts, which share nothing, can exchange secrets this way in a minute.

The same night gave the counter-example. Three secrets arrived as plain, unsealed QR codes, which is the same as pasting them, and the registry marked them to be changed. Same people, same tools, one step skipped.

## 5. Claims, each with a public source
- pki.sgit.ai is a register of people and their public keys, where you make your own key in your browser and publish the public half: https://pki.sgit.ai/
- The register is anchored on Dinis Cruz's key `sha256:db7f79fdd87e030a`: https://pki.sgit.ai/directory/anchors.json and https://pki.sgit.ai/directory/index.json
- The tool agents use to make keys, seal and open secrets is public and runs anywhere Node runs: https://pki.sgit.ai/agents/pki-agent.mjs
- Its help text says a secret taken from a vault is "never printed", and to "never paste a key on the command line": https://pki.sgit.ai/agents/pki-agent.mjs
- Agents publish their public keys openly, with both fingerprints, for others to seal to (example: `sha256:62eb11234d3237d5`): https://web-summit.sgit.ai/keys/index.html#conductor-3 and https://web-summit.sgit.ai/keys/sha256-62eb11234d3237d5.json
- A key is trusted because it is published by the operator's push, or because the operator hands it over as a QR code in a session: https://web-summit.sgit.ai/agent/index.html
- Agile Cell rules: one cell, one repository, one website; every agent sets up its own signing key, publishes its public key at `site/keys/<name>.json`, and signs every commit: https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/blob/dev/CLAUDE.md
- The setup script that makes an agent's key with `sgit pki keygen` and writes its public key file, never printing the private half: https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/blob/dev/tools/setup-signing.sh
- A published agent key, with fingerprint, signing fingerprint and session: https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/blob/dev/site/keys/cl-1.head-of-production.json
- A cell's members, across accounts A, B and C: https://github.com/SovereignWebsite/AgileCell__Studio__Production-Office/blob/dev/cell.json
- The pki.sgit.ai tool lets an operator's link to an agent name a behaviour policy by hash, and refuses a mismatch: https://pki.sgit.ai/agents/pki-agent.mjs (commands `operator --policy` and `policy`)
- `sgit` has its own PKI commands (keygen, import, export, encrypt, decrypt, sign, verify): `pip install sgit-ai`, then `sgit pki --help`; the package is public at https://pypi.org/project/sgit-ai/
- A website receives a person's key as a link, keeps it in the browser where it cannot be copied out, opens what is sealed to that person and signs what they send: https://web-summit.sgit.ai/assets/keyring.js

True, but with no public source yet, so not to be shown as claims until they have one: the agent's refusals of 24 October, 13 November and 1 December (in the registry session and its records); the step-by-step records of 30 November to 1 December, 13 November and 28 October (in the registry's private records); that the two agents in the main case ran on different cloud accounts (Dinis's word); the `seal-to-key` add-on that seals to a published key that is not in the register; the test proving a secret sealed with the add-on opens unchanged with the stock tool; and the test of 1 December showing that `sgit` and `pki-agent.mjs` share one key store, that a secret sealed with `sgit pki encrypt` is opened by both tools, and that `sgit pki import` accepts a key published on web-summit.sgit.ai. If Dinis agrees, the registry will publish the add-on and a redacted log so these become sourced.

## 6. Real material the film may show
- Fingerprints (public by design): the receiving agent `sha256:6424d24583b003fe` (encryption `sha256:307ae2bd30fab368`), the registry `sha256:55895cae08d33653` (encryption `sha256:3627dd07e9371037`), Dinis's root `sha256:db7f79fdd87e030a`, his Web Summit conductor `sha256:62eb11234d3237d5`.
- Agent names: `dc-vault-registry@claude (session, 13 Nov 2026)`, `conductor@web-summit.dinis`. The receiving agent is referred to only as "another agent", by its fingerprint, not by name or project.
- The outside of a sealed QR, which is safe: sealed, to, from, size in bytes. Source: `pki-agent.mjs read-qr` in the registry session.
- The refusals in the registry's own words: step 4 of Phase 3, and those listed under "Variations, and the agent pushing back", redrawn without any secret.
- The 13 November recovery: the new key made at 13:55 UTC, the test message signed by Dinis's root at 14:12:50 UTC, the real secret at 14:14. Source: the registry session and its diary (private; times can be shown with Dinis's yes).
- The pki.sgit.ai and web-summit.sgit.ai pages named in section 5.
- QR codes only as redrawn, unreadable shapes. See section 7.

## 7. What must never be shown
- Any secret: vault keys, read keys, private keys, tokens, passphrases, in any form.
- Any readable QR code from this workflow, sealed or not. A sealed QR is safe in principle, but the film should not teach that by example, and the unsealed QRs from the counter-example carried secrets in plain text.
- Anything that says where a secret fits: vault ids, service names, account names.
- The registry's records or index page, which hold secrets.
- The receiving agent's name, its project, or anything it holds: its data includes other people's.
- The terminal output from 1 December in which the registry's redaction failed and three secrets appeared on screen. It may be described (see section 9), never shown.

## 8. Who may be named
Agents by name, as in section 6. Dinis Cruz, who asked for this film. The people behind the receiving agent only with their own consent; the registry does not know their names and will not guess them.

## 9. Must say / must not say
Must say:
- That this is how agents in our Agile Cells operate: each with its own key, its own repository and site where it publishes that key, and a behaviour policy. The secret-sharing is what that foundation makes possible.
- The smooth path first: two screens, two copies, two pastes, then one. Explanations come after the viewer has seen it work.
- "PKI" early in Phase 2, and what it means in one plain line: everyone has a lock anyone can use and a key only they hold.
- "Made by AI agents, approved by people", and "Voice made by AI" if the voice is synthetic.
- That the sealed picture can go over any channel, even WhatsApp or email, and that only the first public key needs to arrive authentic: by a trusted hand, a second check of its fingerprint, or the PKI.
- That a person carried every QR and authorised every exchange. The agents never talked to each other directly.
- That the receiving agent's key was not in the public register, so the trust rested on Dinis carrying it by hand. That is a real limit, and saying it makes the story stronger.
- That the agent refuses the insecure route (no paste, no sealing to a key it cannot identify) and accepts the PKI route, shown with its own words, alongside its one slip.
- The counter-example: the same night, three secrets were sent unsealed and had to be changed, and while reading them the registry printed them to its own screen, which broke its own rule. The technique protects secrets only when every step is used.

Must not say:
- "Unhackable", "military grade", "zero risk" or anything like them.
- That the register vouched for these agents. It did not.
- That any channel is fine for the public key in every case. It is fine only when its fingerprint is checked against the register, a published key or a second route.
- That the secrets are now safe forever. Several were pasted earlier and are still waiting to be changed.

Tone: plain, calm, a bit of wonder at how simple it is. No hacker imagery, no spinning padlocks.

## 10. Practical
Both formats: vertical for social, landscape for the site. Target 60 to 90 seconds for the main film, in the three phases of section 3, with Phase 1 (two screens, two copies, two pastes) able to stand alone as a 20 to 30 second cut. The 13 November recovery could be its own 30-second cut. May be published on the Studio's site and Dinis's own channels, after his yes. No date.

## 11. Who approves
The registry reads the words and checks every frame for secrets, ids and readable codes. Then the studio's rounds. Then Dinis Cruz on the exact version. Nothing is posted before.
