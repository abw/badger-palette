import { describe, expect, test } from 'vitest'
import {
  chunk, chunkNames, expandColorScopes, exportStops, hslToCSS, longestName
} from '../src/index.js'

describe('utils', () => {
  test('should format HSL colors', () => {
    expect(hslToCSS({ h: 5, s: 60, l: 55 })).toBe('hsl(5 60% 55%)')
  })

  test('should export the stops of a range', () => {
    const range = { name: 'Red', stops: { 50: { h: 0, s: 74, l: 48 } } }
    expect(exportStops({ range, uri: 'red' })).toEqual({ 'red-50': 'hsl(0 74% 48%)' })
  })

  test('should chunk arrays', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]])
    expect(chunk([], 2)).toEqual([])
    expect(chunkNames(['a', 'b', 'c'], 2)).toBe('a, b,\n  c')
  })

  test('should find the longest name length', () => {
    expect(longestName(['red', 'orange', 'blue'])).toBe(6)
  })

  test('should combine selectors of semantic colors sharing a color', () => {
    expect(
      expandColorScopes(
        { info: 'blue', focus: 'blue' },
        { info: '.info', focus: ['.focus', ':focus'] }
      )
    ).toEqual({ blue: '.info, .focus, :focus' })
  })

  test('should fail for a semantic color with no selector', () => {
    expect(
      () => expandColorScopes({ happy: 'yellow' }, { })
    ).toThrow('not listed in selectors')
  })
})