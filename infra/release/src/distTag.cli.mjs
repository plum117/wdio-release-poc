// usage: node infra/release/src/distTag.cli.mjs <version>; reads the v* tags of every branch
import { execFileSync } from 'node:child_process'
import { distTag } from './distTag.mjs'

const tags = execFileSync('git', ['tag', '-l', 'v*'], { encoding: 'utf8' }).split('\n').filter(Boolean)
console.log(distTag(process.argv[2], tags))
