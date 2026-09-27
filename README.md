# Node CLI Template

Opinionated template for building command-line applications and optionally compiling them to a [single executable application](https://nodejs.org/api/single-executable-applications.html) for distribution.

## Usage

Rename `cowsay` to your app name in the following files:

- `package.json`
- `package-lock.json`

```sh
# bash
sed -i "s/cowsay/your_app/g" package.json package-lock.json

# powershell
@('package.json','package-lock.json') | %{ (Get-Content $_) -Replace 'cowsay', 'your_app' | Set-Content $_ }
```

## Demo

Install [vhs](https://github.com/charmbracelet/vhs) and [ttyd](https://github.com/tsl0922/ttyd) from GitHub Releases. Install [ffmpeg](https://github.com/ffmpeg/ffmpeg) with your system package manager. See [notes/vhs.md](./notes/vhs.md) for usage.

```sh
vhs demo.tape
```

## Publishing

Create an npm [access token](https://docs.npmjs.com/about-access-tokens) and add it as a `NODE_AUTH_TOKEN` repository or `production` environment [secret](https://docs.github.com/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets).

Remove `"private": true` from `package.json`. Update the version in `package.json` and `package-lock.json`, commit the changes, and push the commit to `main`.

Tag that commit with the package version and push the tag. The [publish workflow](./.github/workflows/publish.yaml) runs when the tag is pushed. The tag must match `v` followed by the version in `package.json`:

```sh
version="v$(node -p "require('./package.json').version")"
git tag -a "$version" -m "$version"
git push origin "$version"
```

## Minimum Supported Node Version

Requires [25.5.0](https://github.com/nodejs/node/releases/tag/v25.5.0) or higher for `--build-sea`.
