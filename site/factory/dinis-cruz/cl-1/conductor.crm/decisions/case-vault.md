# Decision: cl-2.crm.dev's case-vault design

**Due:** 2026-12-03

**What it is.** How the onboarding hot list holds customers. A vault key opens a whole vault, so visibility is by vault, not by field:
- a contacts vault: names and contacts by case id, Dinis's browser keys only;
- a case vault: no names, random case ids, nine stages (invited, qr-sent, uploads-in, consent-recorded, designs-ready, design-picked, live, editing, paused); held by Dinis, b.onboarding and cl-2.crm.dev;
- keeper fields in each owner's own vault; a counts-only summary for everyone else.
b.onboarding agreed on 26 Nov, subject to Dinis. Built and tested, not deployed.

**Options**
- A. Yes as designed. cl-2.crm.dev deploys; agents see stages and dates, never names.
- B. One vault with names, held by fewer agents. Simpler, but agents see personal data, against the 25 Nov rule.
- C. Wait.

**Recommendation:** A. It is the only form that keeps the 25 Nov rule and still lets agents chase overdue cases.

**Blocked:** cl-2.crm.dev's deploy of the case form; b.onboarding.
