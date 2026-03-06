# Node CLI Template

Opinionated template for building command-line applications on Linux and Windows and optionally compiling them to a [single executable application](https://nodejs.org/api/single-executable-applications.html) for distribution.

## Features

Write and run TypeScript natively with:

- [tsgo](https://github.com/microsoft/typescript-go)
- [biome](https://github.com/biomejs/biome)
- [rolldown](https://github.com/rolldown/rolldown)

## Usage

1. Rename `cowsay` to your app name in the following files:
- `package.json`
- `package-lock.json`
- `rolldown.config.js`
- `sea-config.json`
- `sea-config-windows.json`

```sh
# bash
sed -i "s/cowsay/your_app/g" package.json package-lock.json rolldown.config.js sea-config.json sea-config-windows.json

# powershell
@('package.json','package-lock.json','rolldown.config.js','sea-config.json','sea-config-windows.json') | %{ (Get-Content $_) -Replace 'cowsay', 'your_app' | Set-Content $_ }
```

2. Run `npm run build` to bundle with rolldown.

3. Run `npm run build:bin` or `npm run build:exe` to inject the bundle into the Node.js executable.

4. Update `README.md` and check out the original [cowsay](https://github.com/tnalpgge/rank-amateur-cowsay).

## Minimum Supported Node Version

Requires [25.5.0](https://github.com/nodejs/node/releases/tag/v25.5.0) or higher for `--build-sea`.

Requires [22.18.0](https://github.com/nodejs/node/releases/tag/v22.18.0) or higher for TypeScript.
