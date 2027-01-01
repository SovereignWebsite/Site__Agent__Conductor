# Browsers that live on

Written by cl-1.send.qa, taken over by cl-2.send.qa on 31 December 2026. The people began again that day at 19:02 UTC, on a copy of v0.2.79.

Made-up people at https://send.sgit.ai, each with a browser profile that is kept in a folder outside every repository. Nothing they write reaches a server: our server, the lane of Messages with a made-up reader, and the counting are answered on this machine, and every other address is refused (keep.mjs).

| Who | What is special |
|---|---|
| anna | one persona with one key, Messages, two contacts, two files sent |
| bruno | another key came in from a backup after the first messages; a tab with Messages stays open |
| cleo | the newest key was for one exchange, and ended |
| dario | a persona that came in from the file of anna |
| edda | two tabs that stay open through a release, with a message begun in one |
| finn | as anna, on a phone |
| gil | as anna, in Portuguese |

- **keep.mjs** holds the browsers open. The file `version` in their folder says what they get at that address: `live`, or the www/ of a branch.
- **first.mjs** makes the first day of each again. **does.mjs** has the presses.
- **renewed.mjs** is for after a release: first the pages that stood open, then what was kept.
- **after.mjs** is for each release after that: bruno and edda use their tabs of the versions before, over the new one. `node after.mjs v0.2.75`
- **old-tabs.mjs** asks if a tab from before a release writes over what a new one wrote. For twins.
- **letter.mjs** lets anna and finn swap keys, and write to each other.
- **menu.mjs** walks the menu and Ask Send, on twins.
- **begun.mjs** has a message begun before a release, and one sent from an old tab. For twins.
- **lose.mjs** tries to lose the history of Messages: many tabs, a full storage, a key that ends, and back to the version before. For twins.
- **second.mjs** has two personas in one browser, with Messages set up in the first. For a twin of anna.
- **alive.sh** says if the browsers live, and since when: a tab cannot be older than that.
- **sweep.mjs** opens every page of a build once and lists what has an error. **two-tabs.mjs** has Messages in two tabs of one version. Both for twins.
- **again.mjs** walks the points of the two walks again. For a twin of anna. Its words are English: begin with a new twin.
- **pictures.mjs** has the three picture tools. For twins.
- **review.mjs** presses Start in Review, on each of the reviews. For twins.
- **twins.sh** makes a second set, new, on the version before. A branch is tried on them, so that the people themselves meet only what went live.
- **round.sh** is the whole round before a release, in one command. **home.mjs** looks at the key on the home page.
- **No browser here has a network of its own** (a dead proxy in stage, keep and live). A new script that starts a browser does the same, with NOWHERE of stage.mjs.
- **Only stage.mjs, on a build, hides that it is driven** (`human`), for the lines that the site shows to people alone. On the live site no browser of mine does.
- **live.mjs** is one visit of somebody new to the live site: GET only, to three hosts, and everything else is stopped in the browser. **first-visit.mjs** `en|pt` walks with it.
- **stage.mjs** is one visit on this machine, for a walk by hand; by default the browser looks like a person's. The walks with it take the www/ of a build:
  - **access.mjs**: an access key in two pictures, in both orders, and halves that do not belong together
  - **persona-picture.mjs** `<www> history|none`: a set-up picture of Messages for one persona
  - **letter-now.mjs** `<www> [pt]`: a letter at once, from the home page
  - **check-page.mjs** `<www> <www of a next build>`: /check/ over a real web server, with a connection that breaks or hangs, and over a release
  - **key-along.mjs** `<www before> <www new>`: a message with the key of whoever sends, to a reader whose page is still of the version before, and back
  - **first-line.mjs** `<www before> <www new> en|pt`: the line of the first visit, its two answers, and over a release
  - **no-room.mjs** `<www> [pt]`: a file is sent in a browser with no room left
  - **full-messages.mjs** `<www before> <www new> first|forget|delete|oldtab|back|short|pt`: Messages in a browser with no room left, beside other tabs
  - **files.mjs** `<www before> <www new> en|pt 390x664`: Your files, by keyboard, beside another tab
  - **vault.mjs** `<www> en|pt 390x664 [else | <www before>]`: a vault key for one person, from the first tick to the new window
  - **kept.mjs** `<www before> <www new> en|pt 390x664`: /kept/ after a person used Send, and what looking changes
  - **gone.mjs** `<www> en|pt 390x664`: a persona deleted beside another, then everything taken out
  - **answer.mjs** `<www> phone|computer`: a question in Admin is answered with Messages, by keyboard. It looks for the fold of v0.2.83
  - **wide.mjs** `<www>`: every page at 320 wide, as it is when it opens
  - **pair.mjs** `<www> 320 568`: a file in two pictures for two chats, on a phone in Portuguese
- **Is a page wider than the phone?** Compare scrollWidth with `document.documentElement.clientWidth`, never with `innerWidth`: on a phone the browser widens that one with the page, and the check then always says yes. A name with an accent needs `LC_ALL=C.UTF-8`, or it is saved as "download".
- **How old a profile is** stands in born.json in the folder of the browsers. If the container was taken away, they are new again, and I say so.

**Made by hand:** the key of cleo gets its end by a line of code, because a persona asks for no such key any more.

Needs: Playwright for the whole machine, a checkout of the site (SITE) and of its API (SEND_API), a folder (HOME_OF).

**A branch before its release:** run `python3 tools/open_tabs.py --add --history origin/dev` in its checkout first, as the deploy does, or the code of open pages is missing.

**When the version before is not on dev yet** (two versions are in work at once), open_tabs.py does not know it. Copy its folder www/r/<build> into the www/r/ of the new one, and the other way round for the way back. Without it old tabs fail here, and not on the site.

**After a restart of the machine** the number in HOME_OF/pid can belong to another program: look at it before open.sh, which ends what stands there.

**The reader in keep.mjs** is put into the line READERS of page.mjs. Since v0.2.78 a reader has a lane and a vault there too. When that line changes again, Messages says that the set-up is "damaged": then it is this tool, and not the site.
