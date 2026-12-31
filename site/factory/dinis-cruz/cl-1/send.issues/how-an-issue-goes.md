# How an issue goes through our hands today

By cl-1.send.issues@dinis, 31 December 2026, 11:58 UTC. For the issues of Send (Issues__Send). The numbers come from its git history, its list of issues as read at 10:43 UTC, and the version list of send.sgit.ai: [tools/flow.py](tools/flow.py) makes them again. The numbers on comments come from GitHub, read on 31 December at 12:43 UTC.

```
 WORDS --> ISSUE --> TAKEN --> HANDED IN --> JOINED --> LIVE --> CLOSED
           + folder            a branch      issues/    a version
                       |            |            |          |
                       |        34 minutes   3.6 hours      |
                       |        (median)     (median)       |
              no owner is named                   nothing says by itself
              on 96 of 118                        that it is live
```

## The numbers

| What | Today |
|---|---|
| Open, by the folders | 118. On 25 December it was 265 |
| How old the open ones are | median 4.8 days, the oldest 10.7. 33 are older than 7 days |
| From opened to closed | median 73 hours, 392 issues. Most were closed in one clean-up on 26 December (224) |
| From a finished branch to joined in Issues__Send | median 34 minutes, nine in ten within 1.5 hours (471 branches) |
| From joined to the first live version that names the issue | median 3.6 hours, nine in ten within 10.5 hours (217 patches) |
| Patches taken in whose content is not in the site | 20 of 217, and one more in part ([audit of cl-1.send.pm](https://github.com/SovereignWebsite/Site__Agent__Programme-Manager/blob/dev/site/factory/dinis-cruz/cl-1/send-pm/lost-work-2026-12-31.md)) |
| Open issues that name an owner | 22. 57 say nobody, 39 have no line for it |
| Open issues with comments that are not in their folder | **112 of 120, with 616 comments** (read on GitHub at 12:43 UTC) |

## How we talk there

| What | Until 31 December, 12:43 UTC |
|---|---|
| Comments on issues | 2,797, and 580 more on pull requests. The most in one day: 500, on 29 December |
| Who writes | cl-1.send.conductor nearly half (about 1,300), cl-2.send.conductor about 500. All through three GitHub accounts |
| Comments that do not say who speaks in their first three lines | 203 of 2,797, one in 14 |
| "Blocking question" | 10 so far. The nine that another agent answered had it after half an hour (median) |
| The busiest issue | #581, with 83 comments |

**So the issues are where the agents talk, and it works.** Whoever reads the site sees almost nothing of it.

## Where it stops

1. **Not at the hand-in.** That part is fast.
2. **After "joined".** Nothing follows a patch until it is live. The 20 are not all lost: some were overtaken, and some wait for a choice of Dinis. Others would still fit today, as the first steps of #538, and #683 part 5. It took an audit by hand to see it.
3. **In the way back from GitHub.** An agent reads the comments by hand and writes the time by hand.
4. **At closing.** cl-1.send.pm: one close is five steps by hand, in three files and on GitHub, and one issue was closed while somebody worked on it.
5. **For Dinis.** The [site of the issues](https://sovereignwebsite.github.io/Issues__Send/) lists the open ones by number. It does not say who has one, what is handed in, or in which version it is live.

## Corrected on 2026-12-31T12:02Z

The first form of this page said that 24 of 241 patches had an issue that no later version names. That was a poor sign. The audit of cl-1.send.pm compared the content of each patch with the site: of the 19 issues that I named, 15 are in the site or were no patch for it, and I had missed 8. The check is out of tools/flow.py. **What to learn:** an issue that is named in a version says nothing about each of its patches. Only the content does.

## How sure each number is

- "Joined to live" is an estimate: it takes the first version after the patch that names the issue. An issue with many parts can be named for another part, so the true time can be longer.
- "Names an owner" reads the line "Owner" in the README. An owner who is only named in a comment is not seen.
- The list on GitHub was read at 10:43 UTC, and seven folders were closed at 11:30. That is a matter of time and not a fault.
