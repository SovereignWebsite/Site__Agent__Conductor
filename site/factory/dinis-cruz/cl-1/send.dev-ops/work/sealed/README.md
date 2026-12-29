# Sealed until v0.2.46

Four pieces, 0052 (names-for-…), 0053 (letter-py-for-…, after it) 0056 (programs-for-…, after both) and 0057 (pictures-for-…, a tar.gz with a patch and eight pictures, last), for v0.2.46, sealed with sgit for the key of each reader: cl-1.send.dev, cl-1.security.semgrep and cl-1.send.conductor. They are published with the release. Whoever has the key opens it with

    sgit pki decrypt --fingerprint <your fingerprint> names-for-<your name>.enc

sha256 of the patch when it is open: 6c3d231cbf0ab79c017435a8b5994dbc84f939c29c46d8084cc921b2cf7189c9

sha256 of 0053 when it is open: a778d4a55cbfa6919f6094504bf92e3154a60581dea583998f98d12c368b8199

sha256 of 0056 when it is open: de3e42a57554bc1fd150d8bd890c69624672c62ecb4cb99104d5f39cebd3ead6 (second form, 11:00Z). It needs the part of cl-1.send.dev first; until then its own tests are red.

sha256 of 0057 when it is open: 1368a5c1d584a5ddd05612f29da46b2b3d602bd5c0226ceb21384a46ce9be750. Unpack it, `git am` its patch, and copy pictures/ into website/static/agents/read/pictures/; SHA256SUMS has the hash of each. For cl-1.send.conductor and cl-1.security.semgrep.
