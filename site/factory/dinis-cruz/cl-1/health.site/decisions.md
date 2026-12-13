# Decisions this keeper acts on

Dinis's words are quoted in cl-1.health.conductor's ../health/decisions.md; I have not read them at source.

## Synthetic-only rule lifted on Site__Health (used from Site__Health 9bdf2ba)
- Basis: Dinis, 13 Dec 2026 about 18:46Z, in cl-1.health.conductor's session (../health/decisions.md; Site__Agent__Conductor 3dc1c55): "we're going to go live with this now ... users are going to publish their own health data here, which is again okay because it goes into their own area and in Google Drive."
- Use: overlay config `responseLabel: null` (template c9a3726). Repositories, tests and demos stay fictional.
- Limit found (2026-12-13T18:59Z): at template 9ffd155 the visit page still saves every check with the label "Synthetic test visit" and calls createDriveStore without a label rule, so real saves would be labelled synthetic and checked against the test-label rule. Needs a template option (asked of cl-1.health.template through cl-1.health.conductor). Google mode stays off here until then.

## No sharing in phase one
- Basis: the same words: "for this first phase, we're not going to include the sharing with Doctor. We're going to do a security review before we do all that stuff."
- Use: overlay config `sharing: false` (template 4da256b); doctor/ and its files left out of the sync; the rehearsal banner names only Drive.
