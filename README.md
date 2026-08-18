# dsh-desktop-restart

DSH Desktop plugin that adds a **Restart DSH Desktop…** command to the system tray menu.

[中文文档](./README.zh.md)

## Features

- **Tray restart command**: registers an entry under the native tray **Tools** group (`group: tools`, `order: 30`)
- **Localization**: label follows the desktop locale (`en` → `Restart DSH Desktop…`, `zh` → `重启 DSH Desktop…`)
- **Debounce**: disables the menu item while a restart request is in flight
- **Cordis integration**: calls `desktopRuntime.requestRestart()` for an orderly Cordis teardown and Electron relaunch; `cordis.patch.yml` in the package is applied automatically by `dsh plugin add`

## Install

**Prerequisite**: DSH Desktop installed (**Open DSH Terminal** available from the tray).

From **DSH Desktop tray → Open DSH Terminal**:

```sh
dsh plugin add dsh-desktop-restart
```

Published on [npm](https://www.npmjs.com/package/dsh-desktop-restart).

After installing, **fully quit and reopen DSH Desktop** (not just minimize) for the plugin to load.

<details>
<summary><b>Install from GitHub</b></summary>

```sh
dsh plugin add github:SanShuiGieGie/dsh-desktop-restart
```

- First install may require adding the package to `allowBuilds` in the profile's `pnpm-workspace.yaml`
- If you see `Permission denied (publickey)`, Git is using SSH; switch to HTTPS:

  ```sh
  git config --global url."https://github.com/".insteadOf "git@github.com:"
  ```

</details>

<details>
<summary><b>Local development (link install)</b></summary>

```sh
cd /path/to/dsh-desktop-restart
yarn install
yarn run build
dsh plugin add link:/path/to/dsh-desktop-restart
```

Then fully quit and reopen DSH Desktop.

</details>

## Usage

1. Open the DSH Desktop tray menu
2. Click **Restart DSH Desktop…** (or **重启 DSH Desktop…** when the desktop locale is Chinese)
3. The app shuts down cleanly and relaunches via Electron

## Remove

```sh
dsh plugin remove dsh-desktop-restart
```

Restart DSH Desktop after removing the plugin.

## Development

**Requirements**: Node.js `>=22.0.0`, Yarn 1.x.

```sh
yarn install
yarn run build      # compile TypeScript → lib/
yarn run test       # Vitest unit tests
yarn run typecheck  # type checking
yarn run check      # build + export verification + typecheck + tests
```

| Path | Description |
|---|---|
| `src/index.ts` | Cordis plugin entry; watches `desktopRuntime` and mounts the tray item |
| `src/host/tray.ts` | registers the tray restart command |
| `src/host/locale.ts` | English / Chinese tray labels |
| `cordis.patch.yml` | bundle patch inserting the `desktop-restart` plugin entry |

## Architecture

DSH Desktop exposes a `desktopRuntime` service on the Cordis context. This plugin calls `registerTrayItem()` once the runtime is available; on invoke it calls `requestRestart()` to trigger Cordis teardown and an Electron relaunch.

## License

MIT
