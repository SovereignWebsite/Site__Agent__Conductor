# Decision: rotate the zxehwe8t enum key

**Due:** 2026-12-02

**What it is.** zxehwe8t is the CRM Requests inbox (the lane people write requests into). At hand-over on 25 Nov, crm.dev.a printed the first 12 characters of its enum key to its own session output (not committed) and recommended rotating it. Its keys are held only in crm.dev.a's container on account A, which is winding down.

**Options**
- A. Rotate: a new lane with a new vault key and enum key, made and held by cl-2.crm.dev; senders' pages switch to it; the old lane is drained once more, then closed. Fits with moving the lane to lane.entry/2, which Dinis already agreed.
- B. Keep it: the exposure was a partial key in a session transcript only. The lane still depends on account A's container.

**Recommendation:** A. It removes the exposure and the dependency on a container that may go at any time, in one move.

**Blocked:** cl-2.crm.dev (the lane's new keeper); a.feedback taking the lane (decision 3).
