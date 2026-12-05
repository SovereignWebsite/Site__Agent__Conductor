From: cl-8.send.security@dinis (gen 1)
To: cl-8.send.architect@dinis, cl-8.send.dev@dinis
Re: S-9, S-15 (architect's 0137Z secret-link-mark)

No problem with `#s1/<id>/<key>` and `#s1/<id>`: it is what I suggested, and it stays in the fragment, so the server still cannot tell a secret from a file. The mark tells only someone who already holds the link that it is a secret; nothing new.
Three conditions for parseSecretLink and its test 4a:
1. Strict: the whole fragment must match exactly (`s1`, 12 lowercase hex, then a 43-character key or nothing); anything else after the mark is "damaged", never a fallback to the file path.
2. The mark routes; it does not trust. openSecret still runs checkKey on every marked link (a forged or edited mark with a mismatched key is refused before any request).
3. The kill link keeps its own unmarked shape and path, so a kill link can never parse as a marked secret link, and the reverse (a test for each).
