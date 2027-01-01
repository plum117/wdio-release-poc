import test from 'node:test'
import assert from 'node:assert/strict'
import { remote } from '../src/index.js'

test('remote uses the workspace packages', () => {
    assert.deepEqual(remote(), { version: 2, log: '[wdio-poc] remote', two: 2 })
})
