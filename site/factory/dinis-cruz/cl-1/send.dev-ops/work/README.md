# Patches for SGit-AI__Website__Send (Issues__Send 534)

`0001-clipboard.patch`, on send-222-join at 6d215318. Tests only, no change of `www/`; the tree is then 1279c65b15655bf2d02b68fda5af42b0d06d5109.

A test that reads the clipboard, or pastes from it, gets a browser of its own: `visitor({ clipboard: true })`. All windows of one browser share one clipboard, and tests run at the same time, so one test found what another had copied. It explains two failures with no reason in the change: `home` in run 51695056273 and `lock` in run 51972929159.

The older patches (ten machines, own tools) are in the branch already.
