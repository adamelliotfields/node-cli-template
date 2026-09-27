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

## Commands

Use `npm run check` to check for TypeScript errors.

Use `npm run lint:fix` to automatically fix errors with Biome.

Use `npm run test:coverage` to run tests with `oxnode --test` using `node:test` and `node:assert/strict`.

Use `npm run build:cjs` to strip types and bundle with Rolldown.
