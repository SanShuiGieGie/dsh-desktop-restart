# dsh-desktop-restart

[中文文档](./README.zh.md)

A [DSH Desktop](https://github.com/deepseek-ai) plugin that adds **Restart DSH Desktop…** to the system tray menu, so you can relaunch the app without hunting for the executable.

## Features

- Adds a restart command to the native tray menu under the **Tools** section
- Tray label follows the desktop locale (**English** / **中文**)
- Disables the menu item while a restart is in progress to prevent double triggers
- Integrates with DSH Desktop through [Cordis](https://www.npmjs.com/package/@deepseek-ai/cordis) and a small bundle patch

## Requirements

- [DSH Desktop](https://github.com/deepseek-ai) with plugin support
- For local development: **Node.js** `>=22.0.0` and **Yarn** 1.x

## Install

Open **DSH Desktop tray → Open DSH Terminal** and run one of:

```sh
# npm (recommended after publish)
dsh plugin add dsh-desktop-restart

# GitHub (first install may prompt to approve build scripts)
dsh plugin add github:SanShuiGieGie/dsh-desktop-restart

# local development
dsh plugin add link:/path/to/dsh-desktop-restart
```

After installing, **fully quit and reopen DSH Desktop** so the plugin loads.

### Local development install

When using `link:`, build the plugin first:

```sh
cd /path/to/dsh-desktop-restart
yarn install
yarn run build
dsh plugin add link:/path/to/dsh-desktop-restart
```

Then quit and reopen DSH Desktop.

> **Note:** If `yarn install` fails on Node 23 because of dependency engine checks, this repo ships a `.yarnrc` with `ignore-engines true`. Alternatively, use Node 22 LTS or Node 24+.

## Usage

1. Open the DSH Desktop tray menu.
2. Click **Restart DSH Desktop…** (or **重启 DSH Desktop…** when the desktop locale is Chinese).
3. DSH Desktop shuts down cleanly and relaunches.

The menu item is temporarily disabled while the restart request is in flight.

## Remove

```sh
dsh plugin remove dsh-desktop-restart
```

Restart DSH Desktop after removing the plugin.

## Development

```sh
# install dependencies
yarn install

# compile TypeScript to lib/
yarn run build

# run unit tests
yarn run test

# typecheck without emitting
yarn run typecheck

# full CI-style check (build + export verification + typecheck + tests)
yarn run check
```

### Project layout

| Path | Purpose |
|------|---------|
| `src/index.ts` | Cordis plugin entry — watches `desktopRuntime` and mounts the tray item |
| `src/host/tray.ts` | Registers the restart command in the native tray |
| `src/host/locale.ts` | English / Chinese tray labels |
| `cordis.patch.yml` | Inserts this plugin into the DSH Desktop Cordis bundle |
| `tests/` | Vitest unit tests |

### How it works

DSH Desktop exposes a `desktopRuntime` service on the Cordis context. This plugin:

1. Waits for `desktopRuntime` to become available (or reacts when it appears later).
2. Registers a tray item via `registerTrayItem()` with group `tools` and order `30`.
3. On invoke, calls `desktopRuntime.requestRestart()` for an orderly Cordis teardown and Electron relaunch.

The plugin is injected into the desktop bundle through `cordis.patch.yml`:

```yaml
- insert:
    - id: desktop-restart
      name: dsh-desktop-restart
```

## License

[MIT](./LICENSE)
