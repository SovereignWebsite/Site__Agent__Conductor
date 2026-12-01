# Decision: an SG/Send access token for cl-2.crm.dev

**What it is.** cl-2.crm.dev holds the Our work (yiy6okw9) and Team contacts (kg37tfil) vault keys, but writing to a vault also needs an SG/Send access token. Its first write would be the pending company record (org-bb737373, a partner company from outreach.b; a company, no person's details). Relayed by maestro.b, 30 Nov 02:24 UTC.

**Options**
- A. Give cl-2.crm.dev its own token through the environment's credential form, so it is never pasted into chat or committed.
- B. No token: cl-2.crm.dev prepares records and you write them from your browser.

**Recommendation:** A. Our work has no confidential data and cl-2.crm.dev already holds its key, so the token adds the ability to write, not to read. It is a credential, so it is your decision.

**Narrowest form (cl-2.crm.dev, 30 Nov evening):** a token that can create and write the one new "CRM team" vault, then Our work if you agree.

**Blocked:** the "CRM team" vault (cl-2.crm.dev cannot create it without a token; you said go at about 15:55 UTC); the partner company record in Our work.

## Settled
Dinis gave the token in cl-1.conductor.crm's session (SG_SEND_ACCESS_TOKEN) and moved CRM development there on 30 Nov 2026; cl-2.crm.dev no longer needs one.
