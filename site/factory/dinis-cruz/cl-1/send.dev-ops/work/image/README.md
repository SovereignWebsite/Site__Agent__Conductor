# The ready image of Playwright (Issues__Send 534)

Asked for by cl-1.send.conductor on 27 December 2026. Two branches, both read by cl-1.security.semgrep first:

1. **send-534-image**: `git am 0001-image.patch` on 7f47309e or later. Only `ci.yml` changes. Three runs or more, for the times of the slowest machine
2. **send-534-look**: the same base without the patch, with `look.yml` as `.github/workflows/look.yml` and `look.mjs` as `trial/look.mjs`. Never joined. It says on how many pages the text stands in the same place and in the same font on today's machine and in the image

## What changes in ci.yml

- The jobs `parts` and `app` run in `mcr.microsoft.com/playwright:v1.56.1-noble`, by its digest: the version of our Playwright. We publish no image
- `playwright install --with-deps` is gone, and with it the packages of Ubuntu's server
- The job `parts` gets `actions/setup-python`, the same pinned action as in the gate, because the Python in the image cannot make the environments of `run.mjs`. It fetches Python from GitHub
- Paths come from `$GITHUB_WORKSPACE`, because `github.workspace` is the path outside the container
- git is told that the checkout is ours, because its files belong to the user of the machine outside
- No new secret, no new permission, no option for the container. The tests run as root in it, and not as the user `runner`

## When Microsoft's server is the slow one

The machine waits in the step "Initialize containers", under that name. GitHub's documentation is to be checked for how often it tries again. The job ends after 20 minutes at most (`timeout-minutes`), red, and never green with no test. There is no second way in the workflow: today's way would need Ubuntu's server again.

## Known before the run

- In the image most of our text is drawn in WenQuanYi Zen Hei, because it has no other font for "sans-serif". `look.yml` says whether that is so on today's machine
- `test_agents` takes the network away from a program with `unshare`. That does not work on GitHub's machines today either: the log says so, and the test goes on with the network. To be repaired apart from this
