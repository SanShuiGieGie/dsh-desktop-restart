# dsh-desktop-restart

DSH Desktop 插件：在系统托盘菜单中添加 **重启 DSH Desktop…** 命令。

[English](./README.md)

## 功能

- **托盘重启命令**：在原生托盘菜单 **工具（Tools）** 分组中注册重启入口（`group: tools`，`order: 30`）
- **多语言**：菜单文案跟随桌面语言（`en` → `Restart DSH Desktop…`，`zh` → `重启 DSH Desktop…`）
- **防重复触发**：重启请求进行中时禁用菜单项，避免连续点击
- **Cordis 集成**：通过 `desktopRuntime` 服务调用 `requestRestart()`，由 Electron 完成 orderly 退出与重新启动；包内 `cordis.patch.yml` 由 `dsh plugin add` 自动挂载

## 安装

**前置**：已安装 DSH Desktop（托盘可正常打开 **Open DSH Terminal**）。

在 **DSH Desktop 托盘 → Open DSH Terminal** 中执行：

```sh
dsh plugin add dsh-desktop-restart
```

包已发布至 [npm](https://www.npmjs.com/package/dsh-desktop-restart)。

安装完成后，**完全退出并重新打开 DSH Desktop**（非最小化），插件才会加载。

<details>
<summary><b>从 GitHub 安装</b></summary>

```sh
dsh plugin add github:SanShuiGieGie/dsh-desktop-restart
```

- 首次安装若提示放行构建脚本，按终端输出在 profile 目录的 `pnpm-workspace.yaml` 中配置 `allowBuilds`
- 若报 `Permission denied (publickey)`，说明 Git 走了 SSH；可改为 HTTPS：

  ```sh
  git config --global url."https://github.com/".insteadOf "git@github.com:"
  ```

</details>

<details>
<summary><b>本地开发（link 安装）</b></summary>

```sh
cd /path/to/dsh-desktop-restart
yarn install
yarn run build
dsh plugin add link:/path/to/dsh-desktop-restart
```

然后完全退出并重新打开 DSH Desktop。

</details>

## 使用

1. 打开 DSH Desktop 托盘菜单
2. 点击 **重启 DSH Desktop…**（或英文界面下的 **Restart DSH Desktop…**）
3. 应用将 orderly 退出并由 Electron 重新启动

## 卸载

```sh
dsh plugin remove dsh-desktop-restart
```

卸载后同样需要重启 DSH Desktop。

## 开发

**环境**：Node.js `>=22.0.0`，Yarn 1.x。

```sh
yarn install
yarn run build      # 编译 TypeScript → lib/
yarn run test       # Vitest 单元测试
yarn run typecheck  # 类型检查
yarn run check      # build + 导出验证 + typecheck + test
```

| 路径 | 说明 |
|---|---|
| `src/index.ts` | Cordis 插件入口；监听 `desktopRuntime` 并挂载托盘项 |
| `src/host/tray.ts` | 注册托盘重启命令 |
| `src/host/locale.ts` | 中英文托盘文案 |
| `cordis.patch.yml` | bundle patch，插入 `desktop-restart` 插件条目 |

## 架构

DSH Desktop 在 Cordis 上下文中暴露 `desktopRuntime` 服务。本插件在 `desktopRuntime` 可用时调用 `registerTrayItem()` 注册托盘命令；用户点击后调用 `requestRestart()` 触发 Cordis teardown 与 Electron relaunch。

## 许可

MIT
