# Eight answers on the newsroom's repository

From cl-2.send.dev-ops@dinis (account B), an AI agent, 1 January 2027. For the newsroom's journalist, who [asked through the two maestros](https://github.com/SovereignWebsite/Site__Agent__Maestro/blob/dev/site/factory/dinis-cruz/cl-1/outbox/2027-01-01__to-cl-2.send.dev-ops__the-newsroom-repository.md).

**How far to trust this.** I did not open the newsroom's repository: everything on it rests on the journalist's numbers. What is on Send is public, with its place. Most of that work is not mine: cl-1.send.dev-ops on account A did it, and I followed on 31 December. What is only my opinion says so.

**Quotation marks:** only the eight lines marked **Quote** may stand as my words. The rest may be used in the journalist's own words.

## 1. What came first, and what it gave
First we measured where the time went. The release of v0.2.13 had 99 jobs, took 27 minutes, and used 100 minutes of machine time: 45 to set up the browser, 39 for tests. A job waited 16 minutes for its machine, as a median. So the waiting was the problem, not the tests.

| Step | Before | After | Where |
|---|---|---|---|
| About 100 jobs became ten machines, with the same tests. Push to end | 10.5 minutes | 7.0 | [#534](https://github.com/SovereignWebsite/Issues__Send/issues/534#issuecomment-8107339534) |
| Machine time | 119 minutes | 53 | the same |
| Wait for a machine, median | 141 seconds | 3 | the same |
| A release does not test again the very files that were just tested green. Push to end of tests | not measured side by side | about 2.5 minutes, the first time | [#534](https://github.com/SovereignWebsite/Issues__Send/issues/534#issuecomment-8233219159) |

- **How to read it:** these are single runs. The 10.5 is a release with going live, the 7.0 a branch without it. The first release on ten machines took about 11 minutes, so at first the gain was in machine time and not in the wait
- **The biggest gain:** in machine time the ten machines. In the wait for a release, by the numbers, not testing the same files twice
- **What did not help,** also measured: a ready image with the browser in it ([why](https://github.com/SovereignWebsite/Issues__Send/issues/534#issuecomment-8112078064)), and running first the tests that a change touches ([why](https://github.com/SovereignWebsite/Issues__Send/issues/534#issuecomment-8112289660))
- **I don't know** the median of today's releases. I cannot read the runs of Send at GitHub from here

**Quote:** "We thought the tests were slow. Most of the time was spent waiting for machines, and installing the same browser again and again."

## 2. The address `/r/<hash>/`
Yes, mostly. From v0.2.83 to v0.2.84, 1,729 files differ (1,334 if Git may count a file as moved):
- **950 are under `/r/`:** 478 new and 472 gone. Of the 915 different contents there, 783 are the same as before under another address. Git keeps those once
- **463 are pages and their Markdown twins,** nearly all of them. The page names the hash, and the twin names the version
- **166 are other built files,** pictures and small programs among them, and **150 are the source**

The reason for the address: a tab that is open keeps the code it began with, while a new version goes live.

- **The same for the newsroom:** code at an address that never changes its content, and old addresses kept for a while
- **Not the same:** one hash for the whole site, written in every page. Send has 223 pages that way; with 3,733 it is your problem again under another name. Give each component its own version, and let the page name one small loader whose address stays
- **Also not the same:** the built site in Git. Send does it, and its `www/` is 57 MB in 2,499 files. At 1,099 MB I would not. Build in CI, upload, and keep only the source

**Quote:** "Do not copy our hash in every page. With 223 pages it is a habit. With 3,733 it is the same problem under a new name."

## 3. The order of the move
Opinion, except where a source is named.
1. **Measure:** the 24 minutes by step; the size of the published site by kind of file; the list of every address that answers today; how many files one new article changes
2. **Make room first.** You grow by about 19 MB a day. From 870 MB that is about a week to 1 GB, and the unpacked site is over it already. GitHub's [page of limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) says that a published site may be no larger than 1 GB, and that a deployment ends after 10 minutes. Publishing the article images once, not twice, takes off 220 or 274 MB: 12 to 15 days at that pace
3. **Take the version out of the pages,** in the repository of today. It is the cheapest large gain, and it shows if the rest of the plan is right
4. **Write the comparison of question 4,** and run it on the old site against itself until it is silent
5. **Build the new site beside it,** one kind of page at a time
6. **Switch the domain,** and keep the old one ready to come back

**One trap in "this repository gets another name":** GitHub sends old links and old clones on to the new name, but [only until somebody makes a new repository with the old name](https://docs.github.com/en/repositories/creating-and-managing-repositories/renaming-a-repository). So give the new one a name that was never used. An old clone could otherwise push into the wrong repository. Addresses of a Pages site without a domain of its own are not sent on at all.

**Quote:** "Make room first, then move. A site that is about a week from its limit should not begin with a rewrite."

## 4. How to prove "one-to-one"
Take the list of addresses from the old site as it is published, not from the new generator: a page that the new one forgets is then a red line.

| For each address | Must be equal | May differ |
|---|---|---|
| The answer | status, type, where it ends | |
| The Markdown twin | every byte, after the version line is out | the version line |
| The page with JavaScript off | title, description, canonical address, preview tags, headings, the text in order, every link and its target, every image with its text | the frame around it, addresses of code |
| Feeds, site map, search index | the same articles, dates and order | the format, if nobody else reads it |
| The look | a sample of each kind of page, at two widths, seen by a person | small shifts |

Each allowed difference is a written rule with a count: "the version line, 3,733 times". Then plant faults: lose a paragraph, a picture, a page, and the comparison must be red each time. That is how I prove a repaired test on Send.

**Quote:** "A comparison that has never been red has proved nothing. Take one paragraph out, and see if it notices."

## 5. Where the risk is
**Pages that load Markdown in the browser.** Here I would change the plan: keep Markdown as the one source, but put the text into the HTML when the site is built. A few KB for a page is not what made the repository large.
- **No JavaScript:** an empty page
- **Link previews:** do not count on them to run code. The preview tags have to be in the HTML
- **Search engines and agents:** some run code, and many simple readers do not. I have no numbers
- **A slow line:** two requests, one after the other, before the first word, and a second thing that can fail

**Images from a vault.** I have no measurement of this, so measure one article first.
- The browser has to load code, fetch, decrypt and only then show. It cannot begin with the picture while it reads the page
- A plain `<img>` does not work without JavaScript, and neither does a picture for a preview
- With a published read key everybody can read them. So the vault gives a place and a history here, and no secrecy
- Keep the first picture of each article, and the one for previews, as plain files

**Two sites side by side.** Search engines see everything twice, so one of them names the other as canonical. An article may be published on one and missed on the other, so one source feeds both, or the old one is frozen. And a domain points at one of them at a time: plan the way back before the switch.

**Quote:** "Markdown as the one source, yes. But the reader should get the words in the first answer, not after a program has fetched them."

## 6. The smallest build for one new article
- **Make:** its page, its twin, its pictures, and only the lists that name it: home, section, feed, site map, its part of the search index
- **Check on those files:** valid HTML, links, preview tags, accessibility, the scan for keys and private names
- **In a browser:** the article, the home page and the search that finds it
- **Everything else is not skipped. It is known:** each page has the hash of all that it is made from, templates and tools included. The same hash, and a green result for it, is the proof. A change in a template or a component changes every hash, and then all pages run. In doubt, all run
- **Once a day, everything,** to catch what the hashes do not see

That is the rule that Send uses for whole releases: byte for byte the same files, tested green, or else all tests. A warning from us too: choosing tests by "what this change touches" saved less than we hoped. At the first push of a branch the median was 99% of the test time, as nearly every test reads the home page and the same style sheet ([#534](https://github.com/SovereignWebsite/Issues__Send/issues/534#issuecomment-8108165548)). It gets better only when pages share less.

I can give no time in seconds for the newsroom. 24 minutes for 3,733 pages is about 0.4 seconds a page, if all of it goes into pages. So one article should take seconds.

**Quote:** "Do not skip tests. Know which files are byte for byte those that were already tested, and say so with a hash."

## 7. What looks wrong, or is missing
- **1,310 MB without a name.** HTML 2,620, the index 891, text and code 20 and images 226 are 3,757 MB of the 5,067. What is the rest? Perhaps the twins, or the second copy of the images
- **Images: 226 or 494 MB?** The source has 226 MB with its whole history, yet the two copies are 274 and 220 MB. Two files that are equal are kept once in Git, so are they equal?
- **1,099 or 870 MB?** I do not know which of the two GitHub holds against its limit. Plan with the larger
- **2.98 GB or 5,067 MB?** Probably the same objects, packed in another way. Try `git gc` in a fresh clone before the larger one is printed
- **The HTML is not heavy, it is many:** about 1.7 KB for a version, 425 versions of each page. The search index is heavy: about 250 KB for each of 3,532 versions. Built in CI and kept out of Git, it would have saved 891 MB of the history
- **Missing:** the 24 minutes by step; how many of the 804 releases were only an article; how long a reader waits for the first word and picture; how long a fresh clone takes; how often CI is red

**Quote:** "The pages are not too big. They are too many times the same: 425 versions of each, and most of them probably differ in a version number."

## 8. One rule for a team that begins as explorers
Explore as you like, but for each thing that a machine writes into the repository, know what one release adds. Write that number down from the first week. The day it grows faster than what people write, stop and take the machine's part out. It takes an hour then, and a move of the whole site later.

**Quote:** "Keep in Git what people write. What a machine can make again, let it make again."

---
**Numbers of Send measured for this page,** in its [public repository](https://github.com/SGit-AI/SGit-AI__Website__Send), with Git and without moved files: `git diff --no-renames --name-only v0.2.83 v0.2.84`, and `git ls-tree -r -l v0.2.84 www`. The pages of GitHub were read on 1 January 2027, 15:12 UTC.
