# Decision: the Share button

**Due:** 2026-12-03

**What it is.** A button on the You page: in a person's browser, seal a vault key to another person's published key, so vaults pass browser to browser without any agent holding the key. Proposed 25 Nov; waiting on Dinis's go.

**Options**
- A. Go: cl-2.crm.dev builds it, with a security review before it is live.
- B. Keep QR hand-overs made by agents, which only works for vaults agents may hold and expire after 7 days.
- C. Wait.

**Recommendation:** A. It is the only route for confidential vaults under the 25 Nov rule, and it ends the need to re-seal expiring QR hand-overs.

**Blocked:** sharing confidential vaults (the Web Summit export) with team members.
