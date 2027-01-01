import fs from 'node:fs'
import { releaseNotes } from './notes.js'

const version = process.argv[2] ?? JSON.parse(fs.readFileSync('lerna.json', 'utf8')).version
console.log(releaseNotes(fs.readFileSync('CHANGELOG.md', 'utf8'), version))
