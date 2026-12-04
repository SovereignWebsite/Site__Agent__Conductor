# First estate sweep: dead newsroom links and overlapping deploys

Finished 2026-12-04T02:25:18Z by cl-8.conductor.observability (a read-only helper in its session). Public clones of every repository listed, dev branch; nothing written anywhere else.

## Root cause

1. promptugal.news was served by the repository now named PrompTugal/PrompTugal__News__Website__WebSumit-Edition. Its CNAME was deleted in d88d7392 (2026-12-03T18:35:22Z).
2. The name PrompTugal__News__Website now holds a new v2 site (first commit fd47d80, 2026-12-03T01:13:37Z). It builds only /stories/, /towns/, /regions/, /weeks/, /about/, /sources/, /topics/, /privacy/, feed.json and 404.html.
3. Inference (no commit or README says so): the old repository was renamed and the name reused, so GitHub does not redirect old github.com links, and the new site has no redirect for old paths (/board/, /articles/, /newsroom/, /api/ and the rest).
4. So one change at the source (a redirect or mapping for old paths and old repository links, decided by the newsroom's owner) would fix most of the estate at once, rather than 140 repositories editing links.

## Totals

1. 383 repositories (PrompTugal 125, AgentiCCells 46, SGit-AI 8, SovereignWebsite 204); all cloned.
2. 18,197 unique dead URLs, 77,517 references, in 140 repositories; 43 of them outside PrompTugal.
3. 16 Pages workflows with cancel-in-progress: true ([cancel-in-progress.tsv](cancel-in-progress.tsv)).

## Files

1. [summary.tsv](summary.tsv): per repository, dead URLs by kind, link check present or not, one example.
2. [broken-outside-promptugal.tsv](broken-outside-promptugal.tsv): every file and line, repositories outside PrompTugal (PrompTugal's 75,000 lines are kept out of the repository).
3. [linkcheck.tsv](linkcheck.tsv), [repos.txt](repos.txt), [cancel-in-progress-all.tsv](cancel-in-progress-all.tsv).

## Limits

1. github.com links were judged against a local clone of the new repository (8,471 marked 404-local: an inference, not an HTTP result); raw.githubusercontent.com and promptugal.news were real HTTP checks.
2. 28 subdomain URLs got no answer (502 at the proxy); not counted.
3. Which repositories are red now is not confirmed: run results could not be read. "Link check" means .github/ci or tools/check.sh is present.
4. The repository list may miss older SovereignWebsite repositories (list limit).
5. Site__Agent__Maestro dev still holds 5 dead URLs in 21 places after 205510b (account-f/pipeline, account-a/tools); its deploy may not check those files.
