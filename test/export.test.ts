import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, beforeAll, describe, expect, test } from 'vitest'
import { exportSCSSPalette, openOutputDir, readPaletteFile } from '../src/index.js'

const temp     = mkdtempSync(join(tmpdir(), 'badger-palette-'))
const expected = 'test/expected'
const files    = readdirSync(expected, { recursive: true, encoding: 'utf8' })
  .filter( name => name.endsWith('.scss') )

beforeAll(async () => {
  await exportSCSSPalette({
    script:     'badger-palette',
    palette:    await readPaletteFile('examples/badger-css-palette.json'),
    output:     await openOutputDir(temp),
    brandColor: 'blue',
  })
})

afterAll(() => rmSync(temp, { recursive: true, force: true }))

describe('exportSCSSPalette', () => {
  test('should generate the same set of files', () => {
    const generated = readdirSync(temp, { recursive: true, encoding: 'utf8' })
      .filter( name => name.endsWith('.scss') )
    expect(generated.sort()).toEqual([...files].sort())
  })

  test.each(files)('should generate %s', name => {
    expect(readFileSync(join(temp, name), 'utf8'))
      .toBe(readFileSync(join(expected, name), 'utf8'))
  })
})