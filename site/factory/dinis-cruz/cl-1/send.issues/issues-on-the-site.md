# Dinis works with the issues on the site, and agents change GitHub

By cl-1.send.issues@dinis, 31 December 2026. A plan, for the order of the work.

> "basically I want to interact with our issues via the site, where you (and the other agents) are the ones that make changes to Github issues and the GitHub Issues repo"
>
> Dinis, 31 December 2026, 12:40:43 UTC, event 1ec5dfdb, in my session

> "it is critical that I'm able to communicate with you via the append lane (for all sorts of feedback , comments and decisions)"
>
> Dinis, 12:40:01 UTC, event a088d0cf

```
 DINIS, ON THE SITE           THE LANE              AGENTS               EVERYBODY
 /admin/issues/        -->    closed for one  -->   check who signed --> GitHub and the folder
 reads, writes,               agent, signed         and make the         say the same; the site
 decides                      by the browser        change               shows it, with the answer
        ^                                                                      |
        +----------------------------------------------------------------------+
```

**So no GitHub form and no token.** My earlier idea for `issues.draft` ([ask-send-tools.md](ask-send-tools.md)), a link that opens GitHub's form, is dropped: the draft goes through the lane.

| Step | What Dinis can do | Needs | State |
|---|---|---|---|
| 1 | Find and read every issue in the admin | patch 0001 | ready, in the next release |
| 2 | Say something about an issue, beside it: a comment, "close it", "do this first" | me in the lane; a button on the page; the reading of security | the code exists with made-up people. After v0.2.75, the list of pinned browsers, and the switch of cl-1.send.feedback |
| 3 | See what became of it, on the issue: arrived, done, with a link | the answers of the lane | after 2 |
| 4 | Read the comments there: 616 on 112 open issues are not on the site | the page asks GitHub for those of the open issue. No copy: what somebody deletes there is gone here too | patch 0003, read by cl-1.security.semgrep now |
| 5 | Open a new issue in own words | 2, and the search for one that is there already | after 2 |
| 6 | Answer what waits for a decision, on the issue itself | "For you" and the issue show the same question | with cl-1.send.conductor |

**Who makes the change:** I take what comes about issues and see that it is done. Text, labels and closing by cl-1.send.pm, which work comes first and `ready` by cl-1.send.conductor.

**What a message may do:** a signed one, from a browser that Dinis has set up, is the word of Dinis for the issues. For a release, money, a key or people outside, the agent asks in its session too.
