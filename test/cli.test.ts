import assert from 'node:assert/strict'
import { describe, it } from 'node:test'

import { type CliOptions, formatHelp, parseCliArgs } from '../src/cli.ts'

describe('cli', () => {
  it('should format help message', () => {
    const help = formatHelp({
      name: 'test',
      description: 'Test command',
      arguments: [
        { name: 'input', description: 'Input file' },
        { name: 'output', description: 'Output file', required: false }
      ],
      options: [
        ['-h, --help', 'Display help message'],
        ['-v, --version', 'Display version']
      ]
    })
    assert.match(help, /Usage: test \[options\] <input> \[output\]/)
    assert.match(help, /Arguments:\n\s+input\s+Input file\n\s+output\s+Output file/)
    assert.match(
      help,
      /Options:\n\s+-h, --help\s+Display help message\n\s+-v, --version\s+Display version/
    )
  })

  it('should parse CLI arguments', () => {
    const options = {
      verbose: { type: 'boolean' }
    } satisfies CliOptions
    const argv = ['input.txt', '--verbose']
    const parsed = parseCliArgs<typeof options>(argv, options, { hideBin: false })
    assert.deepEqual(parsed.positionals, ['input.txt'])
    assert.equal(parsed.values.verbose, true)
  })
})
