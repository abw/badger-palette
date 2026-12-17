# Badger Palette

Generate SCSS colour ranges and a palette index for
[Badger CSS](https://badgerpower.com/badger-css/) from a palette data file.

## Installation

```bash
pnpm add -D @abw/badger-palette
```

Requires Node 22.12 or later.

## Usage

```bash
badger-palette -p palette.json -o styles/color
badger-palette -c export-palette-scss.yaml -v
```

| Option | Description |
| --- | --- |
| `-c`, `--config <file>` | Configuration file (`.json` or `.yaml`) |
| `-p`, `--palette <file>` | Palette file |
| `-o`, `--output <dir>` | Output directory |
| `-v`, `--verbose` | List the files as they are written |
| `-V`, `--version` | Print the version number |
| `-h`, `--help` | Show help |

Command line options override the configuration file. Relative paths are
resolved from the current directory. The exit code is 1 if generation fails.

`badger-css-palette-scss` is an alias, for scripts written when the tool was
part of `@abw/badger-css`.

## Palette file

You can generate palette data files with
[Badger Color](https://badgerpower.com/badger-color/), a website for designing
colour palettes. Use its download button to save your palette as a JSON file.
The source code is at
[github.com/abw/badger-color](https://github.com/abw/badger-color).

A palette file looks like this:

```json
{
  "name": "My palette",
  "ranges": {
    "red": {
      "name": "Red",
      "hue": 0,
      "stops": {
        "0":  { "h": 0, "s": 65, "l": 5 },
        "50": { "h": 0, "s": 74, "l": 48 }
      }
    }
  }
}
```

Every range needs a `50` stop, and all ranges should define the same stops.
The `brandColor` (default `blue`) must be one of the ranges.

See [examples](examples) for a complete palette and configuration file.

## Output

`palette.scss` in the output directory, which imports one file for each range
from `range/`.

## Configuration options

| Option | Default |
| --- | --- |
| `rangeDir` | `range` |
| `paletteFile` | `palette.scss` |
| `brandColor` | `blue` |
| `brandColors` | `{ brand: <brandColor> }` |
| `semanticColors` | `info`, `success`, `warning`, `error` |
| `extraSemanticColors` | none |
| `selectors` | CSS selectors for each semantic colour |
| `extraSelectors` | none |

## JavaScript API

```js
import { exportSCSSPalette, openOutputDir, readPaletteFile } from '@abw/badger-palette'

await exportSCSSPalette({
  script:  'my-script',
  palette: await readPaletteFile('palette.json'),
  output:  await openOutputDir('styles/color'),
})
```

## Development

```bash
pnpm install
pnpm test
pnpm lint
pnpm typecheck
pnpm build
pnpm example    # writes examples/output
```
