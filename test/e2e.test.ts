import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it } from 'node:test'

import pkg from '../package.json' with { type: 'json' }

const BIN = join('dist', `${pkg.name}.cjs`)

function run(...args: string[]) {
  return execFileSync('node', [BIN, ...args], {
    encoding: 'utf-8',
    timeout: 1_000,
    stdio: 'pipe'
  }).trim()
}

if (!existsSync(BIN)) {
  console.log(`Skipping e2e tests because ${BIN} does not exist...`)
  process.exit(0)
}

describe('e2e', () => {
  it('should display help message', () => {
    const output = run('--help')
    assert.match(output, new RegExp(`Usage: ${pkg.name} \\[options\\] <message>`))
  })
})
