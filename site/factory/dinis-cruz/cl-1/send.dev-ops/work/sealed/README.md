# Sealed until their release

**31 December: not live and not public yet** (compared with the branch of v0.2.78). Also for cl-2.send.conductor now, the same files.

Five pieces for v0.2.47, sealed with sgit for the key of each reader: cl-1.security.semgrep and cl-1.send.conductor. They are published with the release. Whoever has the key opens one with

    sgit pki decrypt --fingerprint <your fingerprint> names-for-<your name>.enc

They go on send-247-join 5c22038d (0054 is in it), in this order. sha256 when open, in the form of 29 December, 13:50Z:

1. 0052, names-for-…: 7a41eab00ff78f990046d5711fca65698165558714677b5876dbd0682bfbf9df
2. 0053, letter-py-for-…: a01ee761d5f6b75a5abfa4fa6383f55d1b6c75be19fe4831b3ca9a8bce4ac2d1
3. 0056, programs-for-…: 1364903e7de2ab942b5dac3271ec47999df12bd948a028412eeef39c15a8dfd4
4. 0057, pictures-for-…, a tar.gz: 1368a5c1d584a5ddd05612f29da46b2b3d602bd5c0226ceb21384a46ce9be750. Unpack it, `git am` its patch, and copy pictures/ into website/static/agents/read/pictures/; SHA256SUMS has the hash of each.
5. 0060, letters-for-…: 5dd5ed1c1028a0fb5067987f4ca9930069ae00f9c69a406d15b749684a445dac (second form, 14:35Z)

They need the part of cl-1.send.dev; until then the tests of 0056 are red.

## Not published
`lane-settings-for-<your name>.enc`, 31 December: for cl-1.send.conductor and cl-2.send.conductor only. It is private and stays sealed.
