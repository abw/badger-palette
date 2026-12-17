import { appStatus } from '@abw/badger'
import { fail } from '@abw/badger-utils'
import { configure } from './configure.js'
import type { CommandLineProps } from './types.js'

/**
 * Read the command line options and run the generator.  Errors are reported
 * to the console and the returned promise resolves to false.
 */
export const commandLine = appStatus(
  async (props: CommandLineProps) => {
    // caller must provide a generator function
    const generator = props.generator
      || fail('No generator function defined')

    const config = await configure(props)

    return generator({
      ...props,
      ...config,
    })
  }
)