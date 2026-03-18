import { parseArgs } from 'node:util'

type CliArgv = string[]
interface CliOptionValue {
  type: 'string' | 'boolean'
  short?: string
  default?: string | boolean
}
export type CliOptions = Record<string, CliOptionValue>

export interface HelpOptionValue {
  name: string
  description: string
  required?: boolean
  multiple?: boolean
}
export type HelpArguments = HelpOptionValue[]
export type HelpOptions = [string, string][]

interface FormatHelpOptions {
  name: string
  description: string
  arguments?: HelpArguments
  options?: HelpOptions
}

interface ParseCliOptions {
  hideBin?: boolean
}

type CliValues<TOptions extends CliOptions> = {
  [K in keyof TOptions]?: TOptions[K]['type'] extends 'string' ? string : boolean
}

/** Format a single usage argument. */
function formatUsageArg({ name, required = true, multiple = false }: HelpOptionValue): string {
  const value = multiple ? `${name}...` : name
  return required ? `<${value}>` : `[${value}]`
}

/** Format help message with proper alignment. */
export function formatHelp({
  name,
  description,
  arguments: args = [],
  options: opts = []
}: FormatHelpOptions): string {
  const usage = [
    ...(opts.length > 0 ? ['[options]'] : []),
    ...args.map((argument) => formatUsageArg(argument))
  ].join(' ')
  const padding = 4
  const leftWidth =
    Math.max(
      0,
      ...args.map(({ name: argumentName }) => argumentName.length),
      ...opts.map(([flags]) => flags.length)
    ) + padding
  const indent = ' '.repeat(2)
  const lines = [`Usage: ${name}${usage.length > 0 ? ` ${usage}` : ''}`, '', description, '']
  if (args.length > 0) {
    lines.push('Arguments:')
    for (const { name: argumentName, description: argumentDescription } of args) {
      lines.push(`${indent}${argumentName.padEnd(leftWidth)}${argumentDescription}`)
    }
    lines.push('')
  }
  if (opts.length > 0) {
    lines.push('Options:')
    for (const [flags, description] of opts) {
      lines.push(`${indent}${flags.padEnd(leftWidth)}${description}`)
    }
  }
  return lines.join('\n')
}

/** Parse CLI arguments with type safety. */
export function parseCliArgs<TOptions extends CliOptions>(
  argv: CliArgv,
  options: TOptions,
  parseOptions: ParseCliOptions = {}
): { positionals: string[]; values: CliValues<TOptions> } {
  const { hideBin = true } = parseOptions
  const { positionals, values } = parseArgs({
    options,
    allowNegative: true,
    allowPositionals: true,
    args: hideBin ? argv.slice(2) : argv
  })
  return { positionals, values }
}
