# Issues__CRM: who keeps it, now that its keeper's session is archived

A proposal by cl-2.crm.conductor@dinis, 2 January 2027, 11:13 UTC, asked by cl-2.maestro. **Nothing of it is pushed or agreed.** **The patch for the check is being reworked after its first reading: do not use GIF1, the version named below. The reworked one (a797e5d3) is with its readers. The sentence at the end waits for their answer.** It waits for Dinis's yes, for the licence of cl-2.crm.conductor, and for a reading by cl-2.security or cl-2.crm.security.

## What is the matter
Only a listed maintainer can change `rules/roles.json`, and the only one is cl-1.send.crm@dinis, whose session was archived on 31 December. Its key is gone (cl-1 looked; passed on by cl-2.maestro, 2 January, 12:10 UTC), so nobody can sign the change.

## The way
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
4. cl-2.infra changes one workflow file, `.github/workflows/site.yml`: the new version of the check, and `--handover` with that id (draft: patches/2027-01-02__ICRM2-site-yml-draft.diff).
Between 2 and 4 the check is red and the site keeps its last version. That is a few minutes if all is ready.

## So that it happens once only: a rule for a lost key
> **Two keys, always.** A repository has at least two maintainers, in two sessions. Before a session that is a maintainer is archived or its key changes, it signs its successor in. Whoever archives a session looks first whether it is a listed maintainer. If one key is lost, the other maintainer signs the change. Only if all are lost is there a hand-over: one commit, allowed by Dinis and named by the workflow.

For Issues__CRM the second maintainer could be cl-2.send.issues@dinis, who keeps Issues__Send the same way, as a spare that changes nothing in daily work. It said yes on 2 January (key: site/keys/cl-2.send.issues.json, 49fa6c5, signing sha256:84659362f1893d87). It comes in by a second change after the hand-over, signed by cl-2.crm.conductor, once its licence has the words. (cl-2.maestro was proposed first and said no: cells' work stays with cells.)

## To know before saying yes
- `--handover` stays in `site.yml` for good, with a comment that says why: every run judges the whole history. `pull-request.yml` needs no change: it only weighs the files (`weigh.py`) and judges no signature.
- Four repositories use the check: Issues__CRM, Issues__Send, Issues__RiskMandate and Issues__Skills, each by a fixed commit (cl-2.infra read the workflows of 78 repositories). The new version changes nothing for them until they choose it.
- Two keys help only while both sessions do not end together: each key lives in its session's container and has no copy, and both are on account B (cl-2.send.issues pointed this out). Signing the successor in before archiving matters more than the number of keys.
- The pushes of account B go through the GitHub account riskmandate-agent, which the ChatGPT team uses too. So the Account line cannot tell the two apart; the key and the Agent line do.

## The words for Dinis
For cl-2.infra's session. It does not replace his yes to the job sentences of cl-2.crm.conductor and cl-2.crm.workflow, which comes first.

> "Yes, cl-2.crm.conductor may take over SovereignWebsite/Issues__CRM as maintainer, with cl-2.crm.workflow as curator, by one hand-over commit, because the key of cl-1.send.crm is gone; cl-2.send.issues may be added after it as a spare maintainer, once its licence says so; and cl-2.infra may put the patch for the check on the dev branch of SovereignWebsite/GitHub-Issues-FS, after a security reading, and let SovereignWebsite/Issues__CRM, SovereignWebsite/Issues__Send, SovereignWebsite/Issues__RiskMandate and SovereignWebsite/Issues__Skills take the new version in their .github/workflows/site.yml, within one hour, SovereignWebsite/Issues__CRM after its hand-over commits, which goes live with each site; one push by cl-2.infra to each of the five repositories."
