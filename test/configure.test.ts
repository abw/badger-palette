import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterAll, describe, expect, test } from 'vitest'
import { configure } from '../src/index.js'

const temp    = mkdtempSync(join(tmpdir(), 'badger-palette-'))
const output  = join(temp, 'output')
const props   = { script: 'test', version: '0', description: 'test' }
const palette = 'examples/badger-css-palette.json'
const config  = join(temp, 'config.yaml')
writeFileSync(config, `palette: ${palette}\noutput: ${output}\nbrandColor: red\n`)

afterAll(() => rmSync(temp, { recursive: true, force: true }))

describe('configure', () => {
  test('should read the config file', async () => {
    const result = await configure({ ...props, args: ['-c', config] })
    expect(result.brandColor).toBe('red')
    expect(result.palette.ranges.red?.name).toBe('Red')
  })

  test('should let command line flags override the config file', async () => {
    const other  = join(temp, 'other')
    const result = await configure({ ...props, args: ['-c', config, '-o', other] })
    expect(result.output.path()).toBe(other)
  })

  test.each([
    [[],                              'No palette file specified'],
    [['-p', palette],                 'No output directory specified'],
    [['-p'],                          'No palette file specified for the -p option'],
    [['-p', 'missing.json'],          'Palette file does not exist'],
    [['--config', 'missing.yaml'],    'Configuration file does not exist'],
    [['--wibble'],                    'Invalid command line flag'],
  ])('should fail with %j', async (args, message) => {
    await expect(configure({ ...props, args })).rejects.toThrow(message)
  })
})