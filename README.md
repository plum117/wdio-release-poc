# wdio-release-poc

POC of a version-PR release flow for the [webdriverio](https://github.com/webdriverio/webdriverio) monorepo:
pnpm workspace, Lerna fixed mode (one version, one `v<version>` tag), lerna-changelog by PR labels.

Verdaccio in the job stands in for registry.npmjs.org (see `REGISTRY` in `publish.yml`).
webdriverio keeps npm trusted publishing (OIDC) with provenance.

## Flow

1. Merge PRs with a `PR:` label (the changelog sections).
2. Run **Prepare Release** on `main` (or on a maintenance branch such as `v1`). It runs `lerna version`, writes the
   `CHANGELOG.md` entry, and opens the version PR. It also starts Test on it (a PR opened with `GITHUB_TOKEN` starts no workflow).
3. Squash merge the version PR. The merge starts **NPM Publish**.
4. Approve the `release` environment. The job runs `lerna publish from-package`, then pushes the annotated tag and
   creates the GitHub release with the `CHANGELOG.md` entry.

Canary: run **NPM Publish** by hand on any branch. It publishes `<next>-alpha.0.sha-<sha>` to `next`, with no commit and no tag.

## dist-tags

| Version | dist-tag | GitHub release |
|---|---|---|
| pre-release (`2.0.0-beta.0`) | `next` | pre-release |
| the newest version | `latest` | latest |
| an older line (`1.1.1` after `2.0.0`) | `v1` | not latest |

## POC only

- `POC_FAIL_AFTER` (repository variable): `postpublish` of that package fails, to make a partial publish.
- The actions cache keeps the Verdaccio storage between runs.
