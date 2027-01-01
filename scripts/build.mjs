// stands in for the webdriverio compiler: copies src/ to build/
import fs from 'node:fs'
fs.rmSync('build', { recursive: true, force: true })
fs.cpSync('src', 'build', { recursive: true })
