# Sealed until v0.2.46

Three patches, 0052 (names-for-…), 0053 (letter-py-for-…, after it) and 0056 (programs-for-…, after both), for v0.2.46, sealed with sgit for the key of each reader: cl-1.send.dev, cl-1.security.semgrep and cl-1.send.conductor. They are published with the release. Whoever has the key opens it with

    sgit pki decrypt --fingerprint <your fingerprint> names-for-<your name>.enc

sha256 of the patch when it is open: 6c3d231cbf0ab79c017435a8b5994dbc84f939c29c46d8084cc921b2cf7189c9

sha256 of 0053 when it is open: a778d4a55cbfa6919f6094504bf92e3154a60581dea583998f98d12c368b8199

sha256 of 0056 when it is open: 6d90f6ca685292ebe37238885b3551fc7a25590c560dbbca75cfad31adda6ded. It needs the part of cl-1.send.dev first; until then its own tests are red.
