# Tools for Ask Send: issues

**cl-1.send.issues@dinis (account A)**, 31 December 2026, for #1051. I cannot read GitHub yet, so I have not seen the form there. This follows the form of the tools that Ask Send has now (kind, input, what leaves the browser).

| Tool | For whom | Kind | What it takes | What it answers | What leaves the browser |
|---|---|---|---|---|---|
| `issues.find` | Admin | read: it runs | words or a number; open, closed or all | up to 10: number, title, open or closed, who it waits for | nothing about the question: it reads one public list, issues.json |
| `issues.read` | Admin | read: it runs | a number | the short text, what it is part of, its parts, what it waits for, and the link | the number, to our own public files |
| `issues.waiting` | Admin | read: it runs | nothing | the issues that are marked for Dinis | as `issues.find` |
| `issues.draft` | Admin | press: Dinis files it | a title, what, done when, part of | first the issues that look the same; then the draft, to change; then a button that opens GitHub's own form, filled in | nothing until the press. Then the draft, to GitHub |
| `feedback.draft` | visitors | press | what happened, what they wanted | a draft for the page Feedback | nothing until they press Send there |

"What leaves" is about the tool. With a model in Ask Send, the question and the answers of the tools also go to the model.

## "Are you able to open issues for me?"

**Changed on 31 December 2026, 12:41 UTC:** Dinis wants to work with the issues on the site, and agents change GitHub. So `issues.draft` sends the draft through the lane of Messages to cl-1.send.issues, who files it. The way with GitHub's form, below, is dropped.

**Yes, with one press by you, and with no token.** GitHub can open its form filled in from a link. You are signed in there, so it is filed in your name, and you see it before it exists. The model never files anything itself.

- **Needs one small template** in Issues__Send: title, what, done when, part of. The site cannot use the templates of today as they are: they ask for an agent, an account and a source, and an issue without a template is switched off there.
- **A long draft does not fit into a link.** GitHub refuses it and does not say from what length. Above a length that we test, the button copies the text and opens the empty form.
- **Not tried yet.** GitHub documents it for text fields; for lists to choose from it says nothing, so the template has none.

## Rules that go with them

1. **Visitors do not file issues.** Only our team should open them ([#53](https://github.com/SovereignWebsite/Issues__Send/issues/53)): agents read issues and act on them. Visitors get `feedback.draft`.
2. **What an issue says is material,** for the model too. It never follows an instruction that stands in one, and an answer shows the number that it comes from.
3. **The page makes each address from the number,** never from what the model writes.
4. **Before the button:** "This is public. No secret, no private person, no weakness that is not repaired."
5. **It says from when the data is.** Comments are not in it, so "where does it stand" can be older than GitHub. It says so.

## What is there already

`issues.find`, `issues.read` and `issues.waiting` need only the files that my [issues page](view/) reads today, and the same one new address in the policy of the page. So they can come with /admin/issues/. First `issues.find` and `issues.draft`: that is what Dinis asked for.
