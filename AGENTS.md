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

Use `npm run check` to check for TypeScript errors. Use `tsgo` not `tsc` otherwise.

## Linting

Use `npm run lint:fix` to automatically fix errors with Biome.

## Testing

Use `npm run test` to run tests with `node --test`. We use `node:test` and `node:assert/strict`.

## Building

Use `npm run build:cjs` to strip types and bundle with Rolldown.
