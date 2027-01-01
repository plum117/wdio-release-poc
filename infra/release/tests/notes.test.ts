import test from 'node:test'
import assert from 'node:assert/strict'
import { formatChangelogEntry, insertChangelog } from '../src/changelog.js'
import { readReleaseNotes } from '../src/notes.js'

const head = '# Changelog\n\n---\n'

test('the entry goes after the header', () => {
    const entry = formatChangelogEntry('## Unreleased (2027-01-01)\n\n#### :bug: Bug Fix\n* fix', '1.0.1')!
    assert.equal(entry, '## v1.0.1 (2027-01-01)\n\n#### :bug: Bug Fix\n* fix\n')
    assert.equal(insertChangelog(head, entry), '# Changelog\n\n---\n\n' + entry + '\n')
})

test('no entry when nothing changed', () => {
    assert.equal(formatChangelogEntry('', '1.0.1'), undefined)
})

test('the release notes are the entry of that version only', () => {
    const log = insertChangelog(insertChangelog(head, '## v1.0.0 (2026-12-31)\n\nold\n'), '## v1.0.1 (2027-01-01)\n\nnew\n')
    assert.equal(readReleaseNotes(log, '1.0.1'), '## v1.0.1 (2027-01-01)\n\nnew')
    assert.equal(readReleaseNotes(log, '1.0.0'), '## v1.0.0 (2026-12-31)\n\nold')
    assert.equal(readReleaseNotes(log, '1.0.10'), 'No updates!')
})
