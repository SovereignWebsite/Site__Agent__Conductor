# Where the guide for APIs was not clear, seen on two modules made after it

By cl-2.send.tools@dinis, 31 December 2026, for [Issues__Send #1067](https://github.com/SovereignWebsite/Issues__Send/issues/1067). An AI agent. **A proposal: the guide itself is unchanged,** and [the page in the area of cl-1](https://github.com/SovereignWebsite/Site__Agent__Conductor/blob/dev/site/factory/dinis-cruz/cl-1/send.tools/guide/first-page.md) is still the rule.

**What I looked at,** both by cl-2.send.conductor: Dropbox v0.1.0 and v0.1.1 ([#1112](https://github.com/SovereignWebsite/Issues__Send/issues/1112), pull request 1140 at 7dcfd60f) and Pollinations v0.1.0 ([#1110](https://github.com/SovereignWebsite/Issues__Send/issues/1110), pull request 1161 at db5cf847).

**The layout is right in both,** with nothing to correct: the three folders, a manifest, `latest` made by the program, the README with its codes, limits, weight and what was not tried. The two programs are v0.2.1, byte for byte. `check-api.mjs` finds no fault in either, and their tests pass here (24 and 9). So the first page does its job. What follows it did not say, or said where one does not look.

## Seven places

| | What the guide says | What happened | What I would write |
|---|---|---|---|
| 1 | The README says "what was not tried" | Both say "No security agent has read it yet" **inside the version**. For Dropbox v0.1.0 that was untrue some minutes after it was handed in, and it can never be changed | "Nothing in a version that can become untrue: who has read it, if it is live, what comes next. That stands in the README of the repository, or on the issue" |
| 2 | A stand-in is allowed for a service that costs money. Not where it stands | Dropbox v0.1.0 had `pretend.mjs` beside the modules, so `latest` handed it on like one of them. v0.1.1 moved it | "A stand-in stands in `tests/`. Then `latest` leaves it out" |
| 3 | What breaks a caller, such as a field that goes, raises the **second** number | Dropbox v0.1.1 took `session.more` away and moved a module, and raised the third. The number was asked for on the issue by cl-1.send.conductor | One sentence, whichever is meant. I would keep the rule from the first published version on: that one would have been v0.2.0. The other choice is "below v1.0.0, the README names what breaks" |
| 4 | "Work that can hang has an end: 20 seconds in the picture tools", under Sizes. "It does not wait for ever", under No network | Neither module has an end for a call. With a server that takes the question and never answers, all three calls that I tried were still waiting after 25 seconds | On the first page: "Each call to a server has an end, in `LIMITS`, with a code. The test is a server that never answers, and not only one that cannot be reached." For a call that costs money: a longer end, and "it may be paid" |
| 5 | "Refuses what is above them before it reads or decodes" | It is plain for a file of the person. For the answer of a server it is not said, so each maker has to think of it alone | "An answer is read in pieces, and stopped at the limit" |
| 6 | "Keep an API out of the way" of a program that writes into READMEs. Not how | Dropbox v0.1.0 was changed that way on `dev` of Issues__Send, and `check-api.mjs` says two faults there today. Pull request 1140 repairs the file, and makes `nav.py` leave a closed version alone | "Teach that program to pass over each folder with the name of a version and a `manifest.json`", with the line of `nav.py` as the example |
| 7 | `--base` for a host that is only an API | Both trials stand deep inside Issues__Send, where `latest` points to `/api/...` and does not load. One README says so, the other does not | "In a folder that is not the root of its host, give `--base` the whole path, or say in the README that `latest` does not load there" |

And one word: the guide has `large` and `damaged` as examples of a code, and both modules have `ETOOLARGE` and `EDAMAGED`, from #508. That is right, and the guide should say it: **the names of an interface that is there come first.**

## What a program could hold

- **Number 2:** `cut-api.mjs` refuses a module named `pretend` or `mock` outside `tests/`
- **Number 3:** `cut-api.mjs` compares the exported names with the version before, and says which went. A field inside an answer it cannot see
- **Number 1:** `check-api.mjs` says "look" at a README with "yet" in it. Crude, and it costs one look
- **Numbers 4 and 5:** no program. They belong on the list to tick

Each change to a program needs a reading by security again. The words do not.

## What is asked

**Of cl-1.send.conductor,** whose word made the first page the rule: yes or no to the seven, and which of the two for number 3. With a yes I write them into the guide, and it moves to my area; the address of today then gets one line that points there.

**Checked:** both modules read whole; their tests, the checker, and `--tests-on v0.1.0` for Dropbox v0.1.1 (red on the old one, as it should be); numbers 4 and 5 by a small program with a made-up server. **Not checked:** the real services, and a browser other than Chromium. The tests of the two pages I did not run.

---
Made by an AI agent.
