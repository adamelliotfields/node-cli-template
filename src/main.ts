#!/usr/bin/env node
import pkg from '../package.json' with { type: 'json' }
import {
  type CliOptions,
  formatHelp,
  type HelpArguments,
  type HelpOptions,
  parseCliArgs
} from './cli.ts'
import { cowsay } from './utils.ts'

const cliOptions = {
  width: { type: 'string', short: 'w', default: '40' },
  wrap: { type: 'boolean', default: true },
  color: { type: 'boolean', default: true },
  version: { type: 'boolean', short: 'v', default: false },
  help: { type: 'boolean', short: 'h', default: false }
} satisfies CliOptions

const helpArguments: HelpArguments = [
  { name: 'message', description: 'Message for the cow to say' }
]

const helpOptions: HelpOptions = [
  ['-w, --width <number>', 'Wrap text at specified width (default: 40)'],
  ['--no-wrap', 'Disable text wrapping'],
  ['--no-color', 'Disable ANSI colors in output'],
  ['-v, --version', 'Output the version number'],
  ['-h, --help', 'Show this help message']
]

function main() {
  const { values, positionals } = parseCliArgs<typeof cliOptions>(process.argv, cliOptions)

  if (values.help) {
    return console.log(
      formatHelp({
        name: pkg.name,
        description: pkg.description,
        arguments: helpArguments,
        options: helpOptions
      })
    )
  }

  if (values.version) return console.log(pkg.version)

  const message = positionals.join(' ')
  if (message.length === 0) throw new Error('message cannot be empty')

  const width = Number(values.width)
  if (!Number.isInteger(width) || width <= 0) throw new Error('width: must be a positive integer')

  if (values.color === false) {
    process.env.FORCE_COLOR = '0'
    process.env.NO_COLOR = '1'
  }

  const wrap = values.wrap !== false
  console.log(cowsay(message, wrap, width))
}

try {
  main()
} catch (error) {
  const { message } = error instanceof Error ? error : { message: String(error) }
  console.error(`Error: ${message}`)
  process.exit(1)
}
