# The ready image of Playwright (Issues__Send 534)

> **Closed on 27 December 2026: not taken.** The second trial met both conditions, but one checkout in the container took 298 seconds, which never happened without it, and there is a simpler way: [../no-packages/](../no-packages/README.md). The numbers are on #534.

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

## The first trial, 27 December 2026

- **Text: not the same.** Run 52053773935: 178 views (89 pages at two widths), 0 the same, 170 differ, 8 never the same twice. Today's machine draws our text in DejaVu Sans, and the image in WenQuanYi Zen Hei
- **Tests: red three times** (52053770723, 52053780484, 52053782117), at the same place: `rest`. It starts Python with an environment of its own, and Python did not find its library in the container
- **Fetching the image:** 19 to 35 seconds for a machine, 33 machines

## 0002-font-and-python.patch, on bb63875

- The font DejaVu 2.37.3 from npm, with its sha512, the one of the npm registry. The step ends red when "sans-serif" is not DejaVu Sans afterwards. All its faces are needed: with only the six usual ones, 16 views still differed
- Python's library is made known to the container, and the step tries it with an empty environment
- The tree is then a214dfed0a7f19b4447d6057369eb62d3dc16e8c

**Tried here, in the unpacked image.** Without the font it gives the values of GitHub's image, 16 of 16 on eight pages. With the font, 169 views are the same as on today's machine at GitHub, and the other 9 are not the same twice on one machine: they show something random (`/keys/access-card/`, `/secret/share/`, `/tools/passphrase/`, `/use-cases/send-a-password/`, `/admin/media/`).

`look.yml` has the font in its image job now, for a second run.
