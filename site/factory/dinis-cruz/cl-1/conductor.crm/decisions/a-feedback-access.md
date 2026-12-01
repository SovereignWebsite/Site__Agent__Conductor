# Decision: a.feedback's access requests

**Due:** 2026-12-02

**What it is.** a.feedback asks for the zxehwe8t read key (to drain CRM requests, 09:07 to 17:07 UK on weekdays) and write access to Our work (yiy6okw9, non-confidential). Its public key: Site__Agent__Feedback site/keys/a.feedback.json (dev 3c1c14b), encryption sha256:090e0e338234fdcc, signing sha256:db40c4acf3181712; to be checked before sealing.

**Options**
- A. Grant both now (the current zxehwe8t key and Our work).
- B. Grant Our work now; the Requests lane only after rotation (decision 2), sealed with the new key.
- C. Hold both; cl-2.crm.dev keeps the lane.

**Recommendation:** B. No point handing out a key we mean to rotate. Our work has no confidential data, so the risk is low; keys are sealed by cl-2.crm.dev after checking the fingerprints above.

**Blocked:** a.feedback; the hourly Requests check still runs from account A.
