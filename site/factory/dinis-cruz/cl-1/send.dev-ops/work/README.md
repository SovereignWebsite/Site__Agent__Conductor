# Patches for SGit-AI__Website__Send (Issues__Send 534)

`0001-movie.patch`, on send-226-join at 7f47309e. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then 74ee2308a011249549ecd5a2a630990f543f12c7. The build gets another id, because the code of the page changes.

A movie that somebody chooses is shown by its first image. The page drew it at "seeked", and now and then there was nothing to draw yet. Now it waits for the frame that the browser presents (half a second at most), and shows the sign when nothing could be drawn. The new test makes a browser that paints late: it fails with the old page and passes with this one. In browsers that had just started, eight at a time: the old way drew nothing 29 times in 4,768, the new way not once in 4,768.

`0002-no-network.patch`, on 7f47309e, apart from the one above. Tests only, no change of `www/`; the tree is then 376e2844a68745962e988ba81ae33b7544e23a7d.

"The round trip ... with no network" in `test_agents` had the network at GitHub, because `unshare` is refused there. Now Python itself refuses the program every socket and every other program, and the test first shows that this holds: four ways get out without the cut, and all four are refused with it. With `unshare` refused as at GitHub, a program that goes out passes the old test and fails the new one.

The older patches (ten machines, own tools, clipboard) are in the site already.
