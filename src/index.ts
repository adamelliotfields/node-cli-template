#!/usr/bin/env node
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { getAsset, isSea } from 'node:sea'
import { fileURLToPath } from 'node:url'

import { Command } from 'commander'

import { cowsay, shouldUseColor } from './lib/utils.ts'

let pkg: { name: string; version: string; description: string }

if (isSea()) {
  pkg = JSON.parse(getAsset('package.json', 'utf8'))
} else {
  const __dirname = dirname(fileURLToPath(import.meta.url))
  pkg = JSON.parse(readFileSync(join(__dirname, '..', 'package.json'), 'utf-8'))
}

const appName = pkg.name
const appVersion = pkg.version
const appDescription = pkg.description

async function run(message: string, options: { color: boolean; wrap: boolean; width: number }) {
  const useColor = options.color && shouldUseColor()
  console.log(cowsay(message, useColor, options.wrap, options.width))
}

const app = new Command()

app
  .name(appName)
  .description(appDescription)
  .version(appVersion, '-v, --version')
  .argument('<message>', 'Message for the cow to say')
  .option('-w, --width <number>', 'Wrap text at specified width', '40')
  .option('--no-wrap', 'Disable text wrapping')
  .option('--no-color', 'Disable ANSI colors in output')

app.action(async (message: string, options: { color: boolean; wrap: boolean; width: string }) => {
  if (message.length === 0) {
    console.error('message: cannot be empty')
    process.exit(1)
  }

  const width = Number(options.width)
  if (Number.isNaN(width)) {
    console.error('width: must be a number')
    process.exit(1)
  } else if (!Number.isFinite(width)) {
    console.error('width: must be a finite number')
    process.exit(1)
  } else if (!Number.isInteger(width)) {
    console.error('width: must be an integer')
    process.exit(1)
  } else if (width <= 0) {
    console.error('width: must be greater than 0')
    process.exit(1)
  }

  await run(message, {
    color: options.color,
    wrap: options.wrap,
    width
  })
})

app.parseAsync().catch((err: Error) => {
  console.error(`Error: ${err.message}`)
  process.exit(1)
})
