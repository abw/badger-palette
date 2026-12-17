import type { Directory } from '@abw/badger-filesystem'

/** A single color stop.  Hue may be a SCSS expression in generated output. */
export type HSL = {
  h: number | string
  s: number
  l: number
}

export type Stop = {
  h: number
  s: number
  l: number
  hex?: string
}

export type ColorRange = {
  name: string
  hue?: number
  uri?: string
  aliases?: string
  stops: Record<string, Stop>
}

export type Palette = {
  name: string
  ranges: Record<string, ColorRange>
}

export type SemanticColors = Record<string, string>
export type Selectors = Record<string, string | string[]>
export type ColorScopes = Record<string, string>

export type ExportOptions = {
  script: string
  palette: Palette
  output: Directory
  verbose?: boolean
  rangeDir?: string
  paletteFile?: string
  brandColor?: string
  brandColors?: Record<string, string>
  semanticColors?: SemanticColors
  extraSemanticColors?: SemanticColors
  selectors?: Selectors
  extraSelectors?: Selectors
  colorScopes?: ColorScopes
}

export type CommandProps = {
  script: string
  version: string
  description: string
  /** Command line arguments, defaulting to those of the current process */
  args?: string[]
}

export type Config = CommandProps
  & Omit<ExportOptions, keyof CommandProps>
  & { config?: string }

export type Generator = (options: Config) => unknown

export type CommandLineProps = CommandProps & {
  generator?: Generator
}