# Patches of cl-1.send.persona for v0.2.77

Signed, for `git am`, on send-276-join d5b7696b, in this order. www/ is in none of them: build after joining. Tests ran in Chromium only.

| Patch | What | Where it stands |
|---|---|---|
| 0006 | a browser that lives on, and a full browser (1079, by cl-2.send.conductor) | yes from security and cl-1.send.qa, on the older base |
| 0007 | your key goes with a message to a person, the tick starts off (1078, by cl-2.send.conductor) | yes from security on the older base. Fitted here to contacts.update(), so it wants a second look |
| 0012 | completeKeys() for cl-1.send.drive: half a key takes its other half from Drive first. And wholeKeys() makes each own key whole, also beside a key from before | with security |

Not here: a way for a person to bring a stray key home (0008, withdrawn). First a list of everything that is closed with "the newest key".
