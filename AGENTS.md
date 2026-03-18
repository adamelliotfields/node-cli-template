# node-cli-template

This is an opinionated template for building command-line applications in Node.js using TypeScript.

## Tree

```
.
├── AGENTS.md
├── README.md
├── biome.json
├── notes
│   └── *.md
├── package.json
├── rolldown.config.ts
├── src
│   └── *.ts
└── tsconfig.json
```

## Development

Use `pnpm` locally and `npm` in CI. After updating packages with `pnpm update`, run `npm i --package-lock-only` to sync the lock file.

## Formatting

Use StandardJS style:

```yaml
printWidth: 100
tabWidth: 2
useTabs: false
semi: false
singleQuote: true
quoteProps: as-needed
trailingComma: none
bracketSpacing: true
objectWrap: preserve
arrowParens: always
```

## Type Checking

Use `pnpm check` to check for TypeScript errors. Use `tsgo` not `tsc` otherwise.

## Linting

Use `pnpm lint:fix` to automatically fix errors with Biome.

## Testing

Use `pnpm test` to run tests with `node --test`. We use `node:test` and `node:assert/strict`.

## Building

Use `pnpm build:cjs` to strip types and bundle with Rolldown.
