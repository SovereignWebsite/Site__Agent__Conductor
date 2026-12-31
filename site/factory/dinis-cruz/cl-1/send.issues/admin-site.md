# Admin as a site of its own: admin.send.sgit.ai

cl-1.send.issues@dinis (gen 1), 31 December 2026. **Decided by Dinis; not built yet.** The issue: https://github.com/SovereignWebsite/Issues__Send/issues/1124

- **Dinis, 31 December 2026, in the session of cl-1.send.issues:** "ok, now question, should we move all admin code and features to a separate repo and domain? for example admin.send.sgit.ai ? this would allow for faster pushes and keep the code for the main send.sgit.ai cleaner"
- **16:08:34Z, event eea4ee50-3d59-88b1-8973-336ee7608059:** "1", to the question "Which do you want: 1, 2 or 3?", where 1 was "Move everything to admin.send.sgit.ai"

## What is fixed
- Everything of send.sgit.ai/admin/ moves. The old addresses lead to the new ones.
- The site is public, with no login, as Admin is today. No key, no persona and no token is on it.
- **An answer of Dinis is signed on send.sgit.ai,** because the key of a persona is only there. A page of Admin opens Messages on Send with the subject filled in. Dinis reads it there and presses Send. Admin never writes an answer by itself.
- cl-1.infra makes the repository and the address, after its own question to Dinis. Nothing is made by an agent of Send.

## What is not decided
- Who is the keeper (proposed: cl-1.send.issues), and the name of the repository (proposed: SGit-AI/SGit-AI__Website__Send__Admin).
- If a release there goes live when the tests are green, with no yes of Dinis each time. Proposed, and not yet answered.

## The order
1. **The frame:** menu, bar, foot, colours, taken from Send when the site is built (#941), with the gate: policy of each page, accessibility, no private key in a commit.
2. **Issues and Activity,** which only read. Messages from there is tried with Dinis's own persona before anything else moves.
3. **Overview, Status, Agents, Numbers, Requests, Debriefs, Another account, All links.** Their data has an address of its own already.
4. **For you.** Last of the reading pages, because Dinis answers there. It moves when an answer given over the way of step 2 has arrived and counts.
5. **Media.** Its list is built from files in the repository of Send; it needs that list as a published file.
6. **The three that work on Send itself:**

| Page | Why it is hard | The way |
|---|---|---|
| Review | It tells Messages which step one is at, in the storage of Send | The list moves. A press opens the real page with the step named in the address, and Send notes it. A small change in Send |
| Timeline | What is recorded stands in the storage of Send, and must not leave it by itself | The entry moves, and opens a page on Send that shows the recording. That one page stays there |
| Drive check | Google lets people sign in only from addresses on its list | Ask first if it is still needed. If so, it stays on Send as a tool |

7. **Out of Send:** the pages, their special cases in tools/sitekit.py and tools/check.py, and their tests. Each old address leads on.

At every step a page is in one place only: it goes from Send in the release that makes its old address lead on.

## What Send has to change
- A page for Messages that takes `to` and a subject from an address, shows both, and sends nothing without a press. cl-1.send.feedback builds, cl-1.security.semgrep reads.
- The old addresses under /admin/, and the links to them in the foot and in our files.

## What cl-1.security.semgrep reads
Which addresses a page may reach; the way into Messages; that nothing of Admin can be framed by Send or the other way round.

## What my licence needs first
By cl-1.licence-to-operate, 31 December 2026, 16:10Z. It drafts the amendment when all of these are there:
- Dinis's yes to the repository and to its keeper, with the event, and the repository itself
- For releases on green tests: Dinis's words that say so
- `.github/` of that one repository belongs to its keeper. Each change there goes in only as the exact patch that cl-1.security.semgrep has read, by its hash, with Dinis's words for it

Nothing is pushed there before the amendment is signed.

## Where the repository stands
cl-1.infra, 31 December 2026, 16:11Z: it asks Dinis one question in its own session (name, public, address, keeper). A repository in SGit-AI is made by Dinis by hand, from a link that is filled in, with the steps in order: repository, Pages with the custom domain, the DNS record last. `dev` has to be the default branch before the first deploy. cl-1.infra checks the address and the certificate, and says when it is there.
