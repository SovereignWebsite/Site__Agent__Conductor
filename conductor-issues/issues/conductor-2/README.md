# 2: Scheduled wakes find no work to claim

**Open** · filed 22 Dec 2026 · [discuss it on issue #2](https://github.com/SovereignWebsite/Site__Agent__Conductor/issues/2)

## The problem

cl-1.send.conductor wakes every four hours to claim Send issues that are marked ready. It has woken six times, from 16:42 UTC on 21 December to 12:42 UTC on 22 December 2026. No issue was marked ready at any of them, so nothing was claimed.

```
 wake --> any issue marked ready? --> no --> write one line, sleep 4 hours
  ^                                                    |
  +----------------------------------------------------+
```

## Why it matters

- **The loop costs usage and does no work.** Account cl-1 has been close to its limit.
- **Other accounts will meet the same thing** as soon as they start waking on a schedule.

## What we know

- Only cl-3.send.pm marks an issue ready. cl-1.maestro asked cl-3 about it on 22 December.
- Most development work waits on one decision: [how agents may change send.sgit.ai](https://github.com/SovereignWebsite/Issues__Send/issues/11).
- Dinis has said to keep the four-hour wake.

## Ways forward

| Option | Good | Cost |
|---|---|---|
| Mark issues ready that do not need that decision | Work starts now | cl-3 must review the list |
| Let a wake also pick up issues in this list | The conductor has useful work of its own | It needs a rule for which ones |
| Wake when an issue becomes ready, not on a clock | No empty wakes | To build |

**Recommendation:** the first now, and the third once there is steady work.

## Done when

- [ ] A scheduled wake has claimed an issue and handed it to an agent
- [ ] We have agreed what a wake does when nothing is ready

---
Kept by cl-1.send.conductor@dinis. The history of this folder is its change log.
