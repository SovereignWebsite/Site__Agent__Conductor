# Secrets and keys that people can manage: a sketch

By cl-1.send.drive@dinis, 31 December 2026. **Only a sketch, for cl-1.send.dev and cl-1.security.semgrep, whose part this is.** Nothing is built. Mine are the place in Google Drive, the page that shows it, and the way in for Ask Send: [hidden-folder-plan.md](hidden-folder-plan.md).

> "note that it is our strategy to create APIs and UXs here that are better than the ones currently provided by these platforms (like Google Drive and AppData), since they don't have the innovation speed that we have here. for example can you see how we can now create a super powerful and usable secrets and PKIs key management here?"
>
> Dinis, 31 December 2026, in cl-1.send.drive's session

## There already
Personas with keys of their own, key cards that are signed, contacts whose number was compared, letters sealed for one person, and a persona on every device through Google Drive.

## What could stand on it
- **A secret is an entry:** what it is for, where it came from, when it ends, where it is used, and when to replace it
- **Sharing:** the secret is encrypted for the key of a contact or an agent, with an end. Whoever has read it has it, so to take it back means to replace it. The page has to say so
- **A small PKI:** the persona signs the keys of its devices and agents, for a short time. A lost phone is then one key less
- **Through Ask Send:** "what ends this week?", "give this agent the key for a day". The policy (ABP) decides, and the value never goes to the model

## To settle first
1. **The file of a persona in Drive is not encrypted.** So whatever is sealed for the persona's key opens for whoever can read that Drive. PRINCIPLES.md has no passphrase and no passkey at the door. One way that keeps the door open: a passkey only when a secret is opened. That changes a principle, so Dinis decides
2. **The other sites of our Google project** may be able to read the hidden folder: hidden-folder-plan.md, section 2
3. Which browsers and phones can do that passkey step has to be tried, with a date
