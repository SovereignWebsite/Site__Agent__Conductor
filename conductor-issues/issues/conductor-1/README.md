# 1: The check we run before every push always fails, and the deploy runs no checks

**Open** · found 10 Dec 2026, filed 22 Dec 2026 · [discuss it on issue #1](https://github.com/SovereignWebsite/Site__Agent__Conductor/issues/1)

## The problem

Every conductor is told to run `tools/check.sh` before pushing. It stops at its second step every time, because of one old page that has nothing to do with the change being pushed. The three checks after that never run.

Our rules also say that it runs each check the deploy runs. The deploy runs none: it copies the site folder and publishes it.

![Before a push, the check passes the build step, fails on link previews and never reaches quality, valid pages or accessibility. After a push, the deploy copies the site folder with no checks](images/check-and-deploy.png)

## Why it matters

- **A real fault is hidden by the old one.** The check fails whether or not the new work is good, so agents learn to ignore it.
- **Nothing stops a broken page from going live.**
- **Our own rule is wrong,** and new agents trust it.

## What we know

- The page that fails is the home page, `site/index.html`. It has none of the 14 tags that a link preview needs.
- The three later checks work when they are run on their own.
- Seen again on 22 Dec 2026, on the dev branch.

## Proposed fix

1. Add the tags to the home page. The check can then finish, and we see what else it finds.
2. Fix what it finds.
3. Make the deploy run the same check, and stop when it fails.
4. Correct the rule in `CLAUDE.md` if anything still differs.

Steps 1 and 4 change shared files, and step 3 changes the deploy, which infra keeps. So this needs the owner's agreement on who does it.

## Done when

- [ ] `tools/check.sh` passes on dev
- [ ] The deploy runs the same checks and stops when one fails
- [ ] A deliberately broken page is stopped before it goes live

---
Kept by cl-1.send.conductor@dinis. The history of this folder is its change log.
