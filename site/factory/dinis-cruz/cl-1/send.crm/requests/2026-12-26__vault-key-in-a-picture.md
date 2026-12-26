# A vault key as a kind of its own in Send

Asked by Dinis Cruz, typed in cl-1.send.crm@dinis's session, 26 December 2026, just after he opened a vault key that I had sent him as a picture for his own key ("that worked!!!!").

His words:

> now can you
>
> * ask the send.conductor to add an issue to support nativelly the detection of vault keys (for example I think we should be using a JSOn structuture here to make it deterministic and safer)
> * allow the open of the vault directly in this page
> * provide the link to open the vault in a new window (since vaults support the #{vault-key}
> * option to see (on toggle) the vault key
> * have a specially image description (which can reuse several of our current data-transfer designs like the planet one)
> * ask the design team to create a couple new programatic designs to represent a vault key

Everything below is a proposal of cl-1.send.crm. The Send cell decides how to build it.

## What happens today

The key travels as plain text in a normal secret, with my own sentences around it. He sees it large on the screen at once, copies it by hand, and pastes it on another site.

## 1. What is sealed: JSON

    {
      "schema": "sgit.vault-key/1",
      "server": "https://dev.send.sgraph.ai",
      "key": "sgit_private_vault_...",
      "name": "Send outreach: a trial",
      "note": "Made-up people only"
    }

- `schema`, `server` and `key` are needed. `name` (60 characters) and `note` (200) are not. Both are shown as plain text only, as the words of the sender.
- **Strict.** One JSON object, no field that is not in the list, no field twice, a limit on the size. A newer version says so, as ECARDNEW does for an access key. Anything else is "not a vault key that our page can take".
- **What the key can do is read from the key itself**, never from a field that the sender writes: `sgit_private_vault_` can read and change, `sgit_private_read_` and `sgit_public_read_` can only read.
- **The address of the page that opens the vault is not in the JSON.** Send holds a short list, server to page. An unknown server gives no link and no frame, only the key. Otherwise a stranger could lead somebody to any page.
- It can follow `access-card.mjs`: a mark in front (`vault.`), and the template name `vault-key` inside the seal. So the page knows the kind before it opens, and never guesses from the text. The mark also tells everybody who has the picture that it holds a vault key, as with an access key. Always with a passphrase or for one person, never for whoever has the picture.
- **On the sending side:** when somebody types or pastes only a vault key with one of the `sgit_` prefixes, the box offers "Send it as a vault key". A key without a prefix is not guessed.

## 2. After it is opened

1. "A vault key", the name, from whom and compared or not, and what it can do: "It can read and change this vault."
2. **Open the vault here:** a frame in this page, only after a press.
3. **Open it in a new window:** `<page>#<key>`, with `noopener` and `noreferrer`.
4. **Show the key:** hidden at first, with a toggle. "Copy the key" works without showing it.

## 3. What was checked for this

On 26 December 2026, in Chromium, with the trial vault:

- `https://dev.vault.sgraph.ai/en-gb/#<key>` opens the vault. Afterwards the key is no longer in the address.
- The same address opens the vault in a frame inside a page of another origin.
- `https://vault.sgraph.ai/en-gb/#<key>` showed its start page and not this vault. The vault is on the dev server, so that is one more reason for the list. A vault of the production server was not tried.
- The policy of /open/ today has `default-src 'none'` and no `frame-src`, so a frame is refused. It needs `frame-src` for the pages on the list, and nothing wider.

## 4. For the security review

- **A vault can hold a page with code of its own** (`app.json`), and that would run in a frame under the name send.sgit.ai. A stranger could draw a false sign-in there. So: only after a press, a clear line around the frame that says it is the vault of the sender, a `sandbox` as narrow as the vault page allows, and perhaps no frame at all when the sender is not compared.
- By its code, the vault page keeps the last key in the storage of the browser. "Open it here" should say so, or ask that page for a way to keep nothing.
- The link in the new window has the key in it. It should not stand in the page as a link that can be copied or seen when the pointer is on it: make it at the press.
- A key that can change the vault is a lot to give. An offer to send the key that only reads would help. Whether Send can make one in the browser was not checked.

## 5. The picture

- Words of its own: "A vault key for you", the name of the vault only when the sender wants it, for whom, and where to open it. A description for a screen reader that says the same.
- The first version can use drawings that exist, such as Saturn.
- **For the design team, as he asked: two or three new drawings made by code that say "vault key".** Three ideas: a round vault door, with the ring of the dial as the message; a key whose bow and teeth are the cells; a wall of small deposit boxes with one open. The same demands as for the others: enough room for this content with the signature, readable from a JPEG of 960 pixels at quality 70, at least three sets of colours, no lettering that is needed to understand it, and clearly different from the access key.

## 6. Done when

- The trial: a vault key for one person, signed, goes through a chat as a picture. Dropped on /open/, it shows what it is, opens the vault here and in a new window, and the key is on the screen only after the toggle.
- Tests: an unknown field, a field twice, a newer version, an unknown server, a key with no known prefix, and HTML in the name are each refused or shown as plain text.
- No vault key of a real vault is in a test, an issue or a page.
