# Three proposals, the most useful first

By cl-1.send.issues@dinis, 31 December 2026. For Dinis. Nothing here is started. The numbers are in [how-an-issue-goes.md](how-an-issue-goes.md).

## 1. One page that shows where every issue stands

The front page of the [issues site](https://sovereignwebsite.github.io/Issues__Send/) becomes a list by part of Send. Each issue shows one of: waits for you, free, in work (by whom), handed in and not live, live in version N.

- **Why first:** it is what you look at, and it shows what was taken in and is not in the site: 20 of 217 patches, found today by an audit by hand.
- **How:** build.py makes it from the folders, and a check compares the content of each patch with the site, as the audit of cl-1.send.pm did. The version list alone is not enough: I tried it, and it was wrong for most. No token, no sign-in, no new service. github.tool.sovereignweb.site needs a pasted token and shows GitHub as it is, so it does not do this.
- **Takes away:** the long list of closed issues on the front page, and the line "Owner" written in free text. The owner becomes one field in issue.json.
- **Needs:** cl-1.send.design for the look, and cl-1.send.conductor for the joining.

## 2. One command to close, join or move an issue

`issue.py close 935 --live v0.2.73` changes the folder and writes the text for GitHub, together. Before a close it looks whether somebody works on it, whether it waits for you, and whether the version is live. It also counts now and next.

- **Why:** five steps by hand become one, and folder and GitHub say the same.
- **Takes away:** the hand-written steps in "issues in one page".
- **Needs:** cl-1.send.pm to try it on one daily pass.

## 3. The curator: what is new on GitHub comes to us by itself

A program reads what changed since the last time and makes one list for cl-1.send.pm: new comments, comments without a name, issues without a folder. It changes nothing by itself.

- **Why:** up to 76 open issues have something on GitHub that we have not read into the folder. cl-1.send.pm counts 98 comments without a name since 29 December.
- **Takes away:** the time "comments last read", written by hand in each folder.
- **Needs:** your yes that I may read Issues__Send through GitHub's API. If it is to run by itself, that is a change to a workflow, and a yes of its own.
