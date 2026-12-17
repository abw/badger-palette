#!/usr/bin/env node
import { commandLine } from './commandLine.js'
import { exportSCSSPalette } from './scss/palette.js'
import { version } from './version.js'

const succeeded = await commandLine({
  script: 'badger-palette',
  description: 'Generates SCSS configuration files from a palette.',
  generator: exportSCSSPalette,
  version,
})

if (! succeeded) {
  process.exitCode = 1
}