# dsh-desktop-restart

在 DSH Desktop 托盘菜单中添加 **重启 DSH Desktop…** 项。

## 安装

在 **DSH Desktop 托盘 → Open DSH Terminal** 中执行：

```sh
# npm（推荐，发布后）
dsh plugin add dsh-desktop-restart

# GitHub（首次安装可能需要放行构建脚本）
dsh plugin add github:SanShuiGieGie/dsh-desktop-restart

# 本地开发
dsh plugin add link:/path/to/dsh-desktop-restart
```

使用 `link:` 时，需先构建插件，再完全退出并重新打开 DSH Desktop：

```sh
cd /path/to/dsh-desktop-restart
yarn install
yarn run build
```

## 卸载

```sh
dsh plugin remove dsh-desktop-restart
```

卸载后同样需要重启 DSH Desktop。

## 许可

MIT
