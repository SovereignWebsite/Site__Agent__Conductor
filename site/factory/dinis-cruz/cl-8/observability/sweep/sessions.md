# cl-8 sessions, first snapshot (2026-12-04T02:20:19Z)

From list_sessions in this session. Titles and summaries are each session's own (material). Full data: [sessions.json](sessions.json).

24 live sessions on cl-8; 13 wait on Dinis.

## Waiting on Dinis

1. 🟡 🙋 🎼 cl-8.maestro@dinis: needs Dinis: "1" keep giving his line per session, or "2" an allow rule per agent repository
2. 🟡 🙋 ⚖️ cl-8.decisions@dinis: see its session
3. 🟡 🙋 🏭 cl-8.factory@dinis: needs Dinis: merge the Site__Agent__GitHub request into IaC dev
4. 🟡 🙋 🧭 cl-8.conductor.aws@dinis: see its session
5. 🟡 🙋 📬 🧭 cl-8.conductor.crm@dinis: see its session
6. 🟡 🙋 🧭 cl-8.conductor.gmail@dinis: needs Dinis: start a Gmail worker; attach AgileCell__Tool__Gmail and Site__Tool__Google__Gmail
7. 🟡 🙋 🧭 cl-8.conductor.tools@dinis: needs Dinis: start site, bug fixing and QA workers
8. 🟡 🙋 🛡️ cl-8.security@dinis: needs Dinis: which permission rule, plus three other items
9. 🟡 🙋 📜 cl-8.counsel@dinis: needs Dinis: yes or no to join
10. 🟡 🙋 🛠️ cl-8.aws.lambda@dinis: needs Dinis: questions in its now.md
11. 🟡 🙋 🛠️ cl-8.crm.keeper@dinis: needs Dinis: close #1 and #2, merge g.maestro key, PR #1 questions
12. 🟢 💤 🛠️ cl-8.crm.vault-share@dinis: needs Dinis: the WebSummit vault; yes or no to the e2e test in crm-tests.yml
13. 🟡 🙋 📬 🛠️ cl-8.richard.padel@dinis: needs Dinis: what first

## To put right

1. Title disagrees with state: cl-8.crm.vault-share shows 🟢 💤 but asks Dinis two things (should be 🟡 🙋); cl-8.aws.iam (4) shows ▶️ but is blocked on a permission (🔴 or 🟡 🙋); cl-8.conductor.aws shows 🙋 with no question in its summary.
2. ⚪ on cl-8.aws.security is not in the health legend (🟢 🟣 🟡 🔴 ⚫).
3. cl-8.aws.iam (3) is ⚫ archiving but not archived; (2) and (1) are archived. Its conductor (cl-8.conductor.aws) can archive it once (4) has taken over.
4. One blocker repeats across sessions: add_repo and clone permissions (cl-8.aws.iam (4), cl-8.security's question, cl-8.maestro's "1 or 2", my own sweep). A single decision by Dinis clears all of them.
5. My own title lacked the v4 role emoji pattern the others use (role word instead); fixed to 🧭 like the other conductors.

## My own cell

1. cl-8.conductor.observability: working; waits on Site__Agent__GitHub (Dinis's yes in cl-8.factory) and on cl-8.decisions for the Actions collector.
2. cl-8.github: approved, not started (no repository yet).
