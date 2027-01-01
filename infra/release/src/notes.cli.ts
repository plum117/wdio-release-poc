// usage: notes.cli.ts <version> <outFile>; a file, not stdout: pnpm 11 writes its own lines to stdout
import fs from 'node:fs'
import { readReleaseNotes } from './notes.js'

const [version, outFile] = process.argv.slice(2)
if (!version || !outFile) {
    throw new Error('usage: notes.cli.ts <version> <outFile>')
}
fs.writeFileSync(outFile, readReleaseNotes(fs.readFileSync('CHANGELOG.md', 'utf8'), version) + '\n')
