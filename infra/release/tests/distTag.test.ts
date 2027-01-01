import test from 'node:test'
import assert from 'node:assert/strict'
import { distTag } from '../src/distTag.mjs'

const tags = ['v1.0.0', 'v1.1.0', 'v2.0.0-alpha.0', 'v2.0.0', 'v2.1.0']

test('a pre-release goes to next', () => {
    assert.equal(distTag('3.0.0-alpha.0', tags), 'next')
})

test('the newest version goes to latest', () => {
    assert.equal(distTag('2.1.1', tags), 'latest')
    assert.equal(distTag('2.0.0', ['v1.1.0', 'v2.0.0-beta.0']), 'latest')
    assert.equal(distTag('1.0.0', []), 'latest')
})

test('an older line goes to v<major>', () => {
    assert.equal(distTag('1.1.1', tags), 'v1')
})

test('numbers compare as numbers', () => {
    assert.equal(distTag('2.10.0', ['v2.9.0']), 'latest')
})
