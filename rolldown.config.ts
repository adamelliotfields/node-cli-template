import { writeFileSync } from 'node:fs'
import { builtinModules } from 'node:module'
import { platform } from 'node:os'
import { join } from 'node:path'

import { defineConfig, type Plugin } from 'rolldown'

import pkg from './package.json' with { type: 'json' }

const SEA_CONFIG = {
  main: join('dist', `${pkg.name}.cjs`),
  output: join('dist', platform() === 'win32' ? `${pkg.name}.exe` : pkg.name),
  execArgvExtension: 'cli',
  execArgv: ['--no-warnings', '--no-deprecation'],
  disableExperimentalSEAWarning: true,
  useCodeCache: false,
  useSnapshot: false
}

/** Write out a SEA config with the bundle. */
function seaConfig(): Plugin {
  return {
    name: 'sea-config',
    writeBundle() {
      writeFileSync(join('dist', 'sea-config.json'), JSON.stringify(SEA_CONFIG, null, 2))
    }
  }
}

export default defineConfig({
  platform: 'node',
  input: 'src/main.ts',
  output: {
    file: join('dist', `${pkg.name}.cjs`),
    format: 'cjs'
  },
  external: [
    // exclude node built-ins
    ...builtinModules,
    ...builtinModules.map((m) => `node:${m}`)
  ],
  resolve: {
    alias: {
      '@': './src'
    },
    extensions: ['.ts', '.js', '.json', '.node']
  },
  plugins: [seaConfig()]
})
