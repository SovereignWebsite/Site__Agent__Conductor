# Decisions this keeper acts on

Dinis's words are quoted in cl-1.health.conductor's ../health/decisions.md; I have not read them at source.

## Synthetic-only rule lifted on Site__Health (used from Site__Health 9bdf2ba)
- Basis: Dinis, 13 Dec 2026 about 18:46Z, in cl-1.health.conductor's session (../health/decisions.md; Site__Agent__Conductor 3dc1c55): "we're going to go live with this now ... users are going to publish their own health data here, which is again okay because it goes into their own area and in Google Drive."
- Use: overlay config `responseLabel: null` (template c9a3726). Repositories, tests and demos stay fictional.
- Limit found (2026-12-13T18:59Z): at template 9ffd155 the visit page still saves every check with the label "Synthetic test visit" and calls createDriveStore without a label rule, so real saves would be labelled synthetic and checked against the test-label rule. Needs a template option (asked of cl-1.health.template through cl-1.health.conductor). Google mode stays off here until then.

## No sharing in phase one
- Basis: the same words: "for this first phase, we're not going to include the sharing with Doctor. We're going to do a security review before we do all that stuff."
- Use: overlay config `sharing: false` (template 4da256b); doctor/ and its files left out of the sync; the rehearsal banner names only Drive.

## Dinis in this session, 14 Dec 2026 (about 2026-12-14T00:23Z)
> Yes, push c43795c to Site__Health dev

> from now on. Push to dev. Also, by the way, you are going to try to reuse as much files in JavaScript from this site, right? https://health-check.template.sovereignweb.site/ In a way, this site is a demo, not a demo, it's a real world example of sites that should be built on top of the API. So the logic is that API should be the one that you use here. And again, that's why we need to introduce what we're doing there right now, which is the /API/latest, which you should be consuming, but you could also pin specific versions that they're working on. And then we'll take it from there. In fact, let me ask them to pin version 0.1 and then start working on version 0.2.

- Pushed: Site__Health dev fast-forwarded 71b7234..c43795c.
- From now on I push to dev directly (review branches still allowed, Dinis 23:25Z via cl-1.maestro); review and Semgrep follow on the pushed commits.
- Direction: Site__Health is a real-world site built on the template's API. When the template publishes /api/latest and pinned versions (v0.1 first, v0.2 in development), Site__Health consumes the API, pinned to v0.1, instead of copying the template's JavaScript. Today (checked 2026-12-14T00:23Z) https://health-check.template.sovereignweb.site/api/latest/ answers 404, so the copy at a pinned commit stays until v0.1 exists.

## Dinis, 14 Dec 2026 about 00:35Z and 00:56Z (cl-1.health.conductor's session; its decisions.md f768ac6, 69debe2; read at source)
> yes, keep sign-in across reloads on all sites

> The design experiments actually. Keep it on a template for now. Yes, visit accounts and the live terms and the privacy page should basically just confirm what we're doing, what we're collecting, but also that all the data is stored on on Google, and no data come to us.

- staySignedIn true (Site__Health 5f94382), privacy wording as the template's.
- designs/ out of Site__Health; /privacy/ and /terms/ from AgileCell__Service__Health privacy-and-terms.md 8215734 (Site__Health 39b1a9e). No visit counting on this site. No contact line until Dinis gives one.
- The post-deploy live check from the IaC seed (e45458a; Dinis in cl-1.infra's session: "yes, add the post-deploy check to the templates"): Site__Health 1ca5a39.

## Dinis, 14 Dec 2026 about 01:04Z (cl-1.health.conductor's session; its decisions.md 1538eee; read at source)
> yes gent@riskmandate.ai is the main contact

- Read, as the conductor did, as agent@riskmandate.ai (the address asked about). Footer "Contact us" kept; Contact line added to /terms/ (Site__Health 5cb2e23).

## Dinis, 14 Dec 2026 about 01:43Z (cl-1.health.template's session; cl-1.health.conductor decisions.md 2b3cdbf, checked at source by cl-1.google.dev gen 5)
> Keep it in local storage, I think.

- On staying signed in: the family moves to G17 v0.10.0 persist 'device' (template API v0.3). Site__Health: review branch cl-1-health-site/api-v0.3 (d95992d), privacy wording from AgileCell__Service__Health privacy-and-terms.md e7023a1.
