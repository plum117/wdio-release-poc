/**
 * Prepare Release: writes the CHANGELOG.md entry of the new version from the PR labels.
 * It no longer creates the GitHub release: NPM Publish does that after the merge.
 */
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { Changelog } from 'lerna-changelog'
import { load } from 'lerna-changelog/lib/configuration.js'

export function formatChangelogEntry(newChangelog: string, version: string) {
    const changes = newChangelog.slice(newChangelog.indexOf('('))
    if (changes.trim().length === 0) {
        return
    }
    return `## v${version} ${changes}\n`
}

export function insertChangelog(existing: string, entry: string) {
    return existing.replace('---', '---\n\n' + entry)
}

/**
 * The newest tag on this branch (main or a maintenance branch). A release such as 2.0.0 starts
 * from the last release, not from its last pre-release, so its notes list every change since 1.x.
 */
export function previousTagArgs(version: string) {
    const args = ['describe', '--abbrev=0', '--tags', '--match', 'v*']
    return version.includes('-') ? args : [...args, '--exclude', 'v*-*']
}

export interface ChangelogOptions {
    rootDir?: string
    auth?: string
    version?: string
}

export async function generateChangelog(options: ChangelogOptions = {}) {
    const rootDir = options.rootDir ?? process.cwd()
    const auth = options.auth ?? process.env.GITHUB_AUTH
    const version = options.version
        ?? JSON.parse(fs.readFileSync(path.join(rootDir, 'lerna.json'), 'utf8')).version
    if (!auth) {
        throw new Error('Please export a "GITHUB_AUTH" access token to generate the changelog.')
    }

    const config = load({ nextVersionFromMetadata: false })
    config.nextVersion = version
    const changelog = new Changelog(config)
    const latestRelease = execFileSync('git', previousTagArgs(version), { cwd: rootDir, encoding: 'utf8' }).trim()
    const entry = formatChangelogEntry(await changelog.createMarkdown({ tagFrom: latestRelease }), version)
    if (!entry) {
        console.log(`No changelog entry since ${latestRelease}`)
        return
    }
    const changelogPath = path.join(rootDir, 'CHANGELOG.md')
    fs.writeFileSync(changelogPath, insertChangelog(fs.readFileSync(changelogPath, 'utf8'), entry), 'utf8')
    console.log(entry)
    return entry
}
