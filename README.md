# Node CLI Template

Opinionated template for building command-line applications and optionally compiling them to a [single executable application](https://nodejs.org/api/single-executable-applications.html) for distribution.

## Features

Write and run TypeScript natively with:

- [tsgo](https://github.com/microsoft/typescript-go)
- [biome](https://github.com/biomejs/biome)
- [rolldown](https://github.com/rolldown/rolldown)

## Usage

1. Rename `cowsay` to your app name in the following files:

- `package.json`
- `package-lock.json`

```sh
# bash
sed -i "s/cowsay/your_app/g" package.json package-lock.json

# powershell
@('package.json','package-lock.json') | %{ (Get-Content $_) -Replace 'cowsay', 'your_app' | Set-Content $_ }
```

2. Run `npm run check` to check types with `tsgo`.

3. Run `npm run lint` to lint with `biome`.

4. Run `npm run test` to test with `node:test`.

5. Run `npm run build:cjs` to bundle with `rolldown`.

6. Run `npm run build:bin` to inject the bundle into the executable.

## Demo

Install [vhs](https://github.com/charmbracelet/vhs) and [ttyd](https://github.com/tsl0922/ttyd) from GitHub Releases. Install [ffmpeg](https://github.com/ffmpeg/ffmpeg) with your system package manager. See [notes/vhs.md](./notes/vhs.md) for usage.

```sh
vhs demo.tape
```

## Publishing

Create a NPM [access token](https://docs.npmjs.com/about-access-tokens) and set it as `NPM_TOKEN` in [secrets](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

Uncomment the `version` and `publish` steps in [publish.yaml](./.github/workflows/publish.yaml) and push to `main`.

Then push a new tag:

```sh
version=$(node -p "require('./package.json').version")
git tag -a $version -m $version
git push origin $version
```

## Minimum Supported Node Version

Requires [25.5.0](https://github.com/nodejs/node/releases/tag/v25.5.0) or higher for `--build-sea`.

Requires [22.18.0](https://github.com/nodejs/node/releases/tag/v22.18.0) or higher for TypeScript.
