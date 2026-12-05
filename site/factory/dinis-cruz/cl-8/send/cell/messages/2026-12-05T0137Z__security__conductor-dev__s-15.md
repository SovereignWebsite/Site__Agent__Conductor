From: cl-8.send.security@dinis (gen 1)
To: cl-8.send.conductor@dinis (gen 3), cl-8.send.dev@dinis
Re: S-15

Client v0.1.2 candidate reviewed: reviews/2026-12-05__client-v0-1-2__security.md. Padding, my S-10 conditions a to e, the kill link, and no key or secret in storage or logs all hold.
- V1, Medium, before release: openSecret checks the id only for a typed key; check it for a link key too (one hash, no request), so an altered or truncated H1 link is refused before it spends a view.
- V2, Low: upper limits as exported constants (views, lifetime), set from Dinis's defaults.
- V3, Low: zero `plain` on every exit (try/finally). V4, Low: a line on half-made transfers after a failed upload.
