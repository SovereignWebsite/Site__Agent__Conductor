# cl-8.conductor.crm: generations

Every session of this conductor and of its workers, by generation. A worker past 300k tokens is recycled: it hands over in its restart.md (Site__Agent__CRM dev, site/factory/dinis-cruz/account-cl-8/<name>/), I start the next generation, check it, the old one sets ⚫ and pushes, then I archive it.

## cl-8.conductor.crm@dinis
| Gen | Session | Started | State |
|---|---|---|---|
| 1 | session_015gaHdcZVV6eJMcbsqMd5rM | 3 Dec 18:38 UTC | about 735k; handover 11bc461; archived by cl-8.maestro once pushed |
| 2 | session_015gaHddpBJatmvaSUYJtvHE | 4 Dec 04:11 UTC (by cl-8.maestro gen 2) | active; signs as cl-8.conductor.crm-2@dinis (key d554f9e) |

## Workers (context at 04:14 UTC 4 Dec, get_session)
| Worker | Gen | Session | Context | Next |
|---|---|---|---|---|
| cl-8.crm.vault-share@dinis | 1 | session_015gaHdaHP4ie9ZFmFvBAP2Y | 761k | first to recycle: asked to hand over (04:15 UTC) |
| cl-8.crm.keeper@dinis | 1 | session_015gaHddP7RoPk3QurNh7zcG | 530k | second |
| cl-8.crm.email@dinis | 1 | session_015gaHdbb8gkq5EEmUCCKJVC | 406k | third (idle) |
| cl-8.richard.padel@dinis | 1 | session_015gaHdaNsTJTu8i8SdLaA4H | 296k | watch; near 300k |
| cl-8.crm.padel@dinis | 1 | session_015gaHddwycBDMoA4tbDqXAW | 171k | fine |
