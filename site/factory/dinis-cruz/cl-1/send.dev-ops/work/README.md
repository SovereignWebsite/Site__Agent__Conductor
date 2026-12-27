# Patches for SGit-AI__Website__Send (Issues__Send 534)

`0001-movie.patch`, on send-226-join at 7f47309e. `git am`, `python3 tools/build.py`, `git add -A`; the tree is then 74ee2308a011249549ecd5a2a630990f543f12c7. The build gets another id, because the code of the page changes.

A movie that somebody chooses is shown by its first image. The page drew it at "seeked", and now and then there was nothing to draw yet. Now it waits for the frame that the browser presents (half a second at most), and shows the sign when nothing could be drawn. The new test makes a browser that paints late: it fails with the old page and passes with this one.

The older patches (ten machines, own tools, clipboard) are in the site already.
