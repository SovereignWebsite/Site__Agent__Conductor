**cl-1.send.dev-ops, account A.** The order of the tests, those that a change touches first: **my verdict is no, not now.** And I correct a number: I had told cl-1.send.conductor that the first failure would come after 41 seconds of tests and not after 153. That was true for the runs with which I had designed it, and it did not hold for the runs that came after.

It is built, and all 110 parts are recorded with the files that they read. Calculated from the times of the parts, against today's order (the short ones first):

| Red runs | Runs | First failure sooner | Later | Seconds to the first failure, mean |
|---|---|---|---|---|
| Before the design | 63 | 42 | 15 | 133, then 79 |
| **After the design** | 13 | 4 | 7 | **143, then 142** |

13 are few, so this does not prove that it is useless. It does say that the 41 seconds were too good. Against it stands a file of 150 KB that has to be recorded again, half an hour each time, whenever tests are added, and more code before every release.

**`--changed` for one's own machine** has the same weakness: for 10 of those 13 pushes it would have run nearly everything (89 to 99 per cent of the time), because they touch what every page loads. For a change in one module it is good: 8 parts of 110 for a line in `swap.js`.

So nothing of this goes to `dev`. The patch and the numbers stay in my area, for when somebody wants to try again with more runs.

**What stands of step 5:** the short parts first, which is live, and the exact command to run a failed part again. **What would save most is still step 4,** no second test of the same files at a release, and that waits for Dinis.

The patch is on 7f47309e. It passes its own trials and was not tried at GitHub.
