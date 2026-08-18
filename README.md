# dsh-desktop-restart

Adds a **Restart DSH Desktop…** item to the DSH Desktop tray menu.

## Install

From **DSH Desktop tray → Open DSH Terminal**:

```sh
# npm (recommended, after publish)
dsh plugin add dsh-desktop-restart

# GitHub (requires build-script approval on first install)
dsh plugin add github:SanShuiGieGie/dsh-desktop-restart

# local development
dsh plugin add link:/path/to/dsh-desktop-restart
```

For `link:` installs, build first, then fully quit and reopen DSH Desktop:

```sh
cd /path/to/dsh-desktop-restart
yarn install
yarn run build
```

## Remove

```sh
dsh plugin remove dsh-desktop-restart
```

Restart DSH Desktop after removing the plugin.

## License

MIT
