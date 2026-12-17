import { brightWhite, cmdLineFlags, quit } from '@abw/badger'
import { dir, file } from '@abw/badger-filesystem'
import { fail } from '@abw/badger-utils'
import type { CommandProps, Config, Palette } from './types.js'

// command line options which take a value, and how to describe them
const VALUE_OPTIONS = {
  config:  'config file',
  palette: 'palette file',
  output:  'output directory',
}

export async function configure(
  { script, description, version, args }: CommandProps
): Promise<Omit<Config, keyof CommandProps>> {
  const { flags } = cmdLineFlags(
    {
      options: 'config palette output verbose help version',
      short: {
        c: 'config',
        p: 'palette',
        o: 'output',
        v: 'verbose',
        h: 'help',
        V: 'version'
      },
      on: {
        help:    () => help({ script, description, version }),
        version: () => quit(`Version ${version}`),
        ...Object.fromEntries(
          Object.entries(VALUE_OPTIONS).map(
            ([option, label]) => [
              option,
              (_name, arg, rest, values) => {
                values[option] = rest.shift()
                  || fail(`No ${label} specified for the ${arg} option`)
                return true
              }
            ]
          )
        )
      }
    },
    args && [...args]
  )

  // command line flags take precedence over the configuration file
  const options: Record<string, unknown> = typeof flags.config === 'string'
    ? { ...(await readConfigFile(flags.config)), ...flags }
    : flags

  const palette = typeof options.palette === 'string'
    ? await readPaletteFile(options.palette)
    : fail('No palette file specified')

  const output = typeof options.output === 'string'
    ? await openOutputDir(options.output)
    : fail('No output directory specified')

  return { ...options, palette, output }
}

async function readDataFile<T>(path: string, type: string): Promise<T> {
  const source = file(path, { codec: 'auto' })
  if (! await source.exists()) {
    fail(`${type} file does not exist: ${source}`)
  }
  return await source.read<T>()
}

export const readConfigFile = (path: string) =>
  readDataFile<Record<string, unknown>>(path, 'Configuration')

export const readPaletteFile = (path: string) =>
  readDataFile<Palette>(path, 'Palette')

export async function openOutputDir(path: string) {
  const output = dir(path)
  await output.mustExist({ create: true })
  return output
}

function help({ script, description, version }: CommandProps): never {
  const program  = brightWhite(script)
  const usage    = brightWhite('Usage')
  const options  = brightWhite('Options')
  const examples = brightWhite('Examples')
  return quit(`${program} v${version}

  ${description}

${usage}:
  ${program} [options]

${options}:
  -c <file> / --config <file>   Configuration file (.json or .yaml)
  -p <file> / --palette <file>  Palette file
  -o <dir>  / --output <dir>    Output directory
  -v        / --verbose         Verbose mode
  -V        / --version         Print version number
  -h        / --help            This help

${examples}
  ${program} -c path/to/your-config-file.json
  ${program} -c path/to/your-config-file.yaml
  ${program} -p path/to/your-palette-file.json -o path/to/output/dir
`)
}