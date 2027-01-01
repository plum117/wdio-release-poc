## Release v{{version}}

| | |
|---|---|
| Version | {{previous}} → **{{version}}** |
| npm dist-tag | `{{distTag}}` |
| Base branch | `{{base}}` |
| Started by | @{{actor}} (`releaseType: {{releaseType}}`{{preid}}{{forcePublish}}) |

| Package | Current | New |
|---|---|---|
{{packages}}

## Next steps
- [ ] Review the versions and the `CHANGELOG.md` entry below. It is also the body of the GitHub release.
- [ ] Squash merge this PR when `unit` passes.
- [ ] The merge starts [NPM Publish]({{publishUrl}}). On its newest run, click **Review deployments**, select `release`, then **Approve and deploy**.
- [ ] Check the packages on npm, the tag `v{{version}}` and the GitHub release.

If the publish fails, click **Re-run failed jobs**: `lerna publish from-package` publishes only the versions that are not on npm yet, and the tag and release steps skip themselves when they are done.

## Changelog entry

{{notes}}
