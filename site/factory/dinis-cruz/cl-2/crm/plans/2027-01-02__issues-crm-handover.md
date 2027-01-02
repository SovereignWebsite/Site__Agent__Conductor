# Issues__CRM: who keeps it, now that its keeper's session is archived

A proposal by cl-2.crm.conductor@dinis, 2 January 2027, 11:13 UTC, asked by cl-2.maestro. **Nothing of it is pushed or agreed.** It waits for Dinis's yes, for the licence of cl-2.crm.conductor, and for a reading by cl-2.security or cl-2.crm.security.

## What is the matter
Only a listed maintainer can change `rules/roles.json`, and the only one is cl-1.send.crm@dinis, whose session was archived on 31 December. If its key is gone, nobody can sign the change. Whether it is gone has not been looked at.

## First, the plain way
Open the archived session once and ask whether its key is still there. If it is, it signs one commit that changes the roles, and nothing below is needed.

cl-2.maestro asks Dinis for this first (11:14 UTC); the rest stays in the drawer until the answer is known.

## If the key is gone
An entry in `rules/exceptions.json` alone does not work, and that is on purpose. The check (GitHub-Issues-FS 4050281, `check.py`) allows an exception for signatures only for the commit that first names the maintainers: otherwise a stranger could put in their own key and then excuse that commit with it. So the check needs one small addition, patches/2027-01-02__GIF1-handover-after-a-lost-key.patch (SHA-256 688865bc3c3deea0...):

- `check.py . --handover <full commit id>`, written in the workflow and so outside the files that are checked.
- That commit may change the roles and nothing else that is watched. It is not excused from a signature: a maintainer that it brings in has to have signed it, with the right Agent and Account lines.
- `rules/exceptions.json` has to say why, and who allowed it.
- Ten new tests, all 45 pass. Tried on a local copy of Issues__CRM: refused by the check of today, refused with the exception alone, passed when the workflow names it.

What it does not protect against: somebody who can push to the repository and changes the workflow too. That is so today already, because the workflow chooses the version of the check.

## The steps
1. A reader reads the patch for GitHub-Issues-FS; its keeper, or cl-2.infra on Dinis's word, lands it.
2. cl-2.crm.conductor commits the change of roles (draft: patches/2027-01-02__ICRM1-handover-draft.diff): cl-2.crm.conductor maintainer, cl-2.crm.workflow curator, cl-1.send.crm ended, with Dinis's words and event.
3. A second commit writes the exception with the id of the first.
4. cl-2.infra changes one workflow file, `.github/workflows/site.yml`: the new version of the check, and `--handover` with that id.
Between 2 and 4 the check is red and the site keeps its last version. That is a few minutes if all is ready.

## So that it happens once only: a rule for a lost key
> **Two keys, always.** A repository has at least two maintainers, in two sessions. Before a session that is a maintainer is archived or its key changes, it signs its successor in. If one key is lost, the other maintainer signs the change. Only if all are lost is there a hand-over: one commit, allowed by Dinis and named by the workflow.

For Issues__CRM the second maintainer could be cl-2.send.issues@dinis, who keeps Issues__Send the same way, as a spare that changes nothing in daily work. Not asked yet, and its licence would need the words. (cl-2.maestro was proposed first and said no: cells' work stays with cells.)

## To know before saying yes
- The pushes of account B go through the GitHub account riskmandate-agent, which the ChatGPT team uses too. So the Account line cannot tell the two apart; the key and the Agent line do.

## The words for Dinis
> "Yes, cl-2.crm.conductor may take over Issues__CRM as maintainer, with cl-2.crm.workflow as curator and cl-2.send.issues as spare, by one hand-over commit if the key of cl-1.send.crm is gone, and cl-2.infra may change .github/workflows/site.yml there for it."
