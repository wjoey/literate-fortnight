# dsh-skin-gallery

给 DeepSeek Harness Web 界面用的皮肤包。内置「鱼娘 · 深海」，右下角按钮打开菜单，可切回默认皮肤或切换其它主题。

## 它做了什么

- 只覆盖 `--dsw-alias-*` 语义色令牌，不改布局、不动组件结构
- 装饰层用 `position: fixed` + `pointer-events: none`，永远不会挡住点击
- 鱼娘以 `body` 背景水印的形式轮播，天然在所有面板之下
- 卸载或切回默认时，样式和 DOM 全部回收，不留痕迹

## 安装

三种方式任选其一：

**方式一：本地目录（开发/预览）**

复制下面这段到终端执行，它会克隆到 `~/literate-fortnight` 并打印出可直接复制的安装命令：

```bash
git clone https://github.com/wjoey/literate-fortnight.git ~/literate-fortnight && \
echo "plugin_manager({ action: 'install_bundle', target: '$HOME/literate-fortnight' })"
```

把打印出来的那行命令复制到 DSH 里执行即可（`$HOME` 已自动替换成你的真实路径）。不想用命令行，也可以在 DSH 里 **插件** → **添加插件** → 选择 `~/literate-fortnight` 文件夹。

**方式二：npm（发布后一键装）**

发布到 npm 后，在 **插件** → **添加插件** 里输入包名 `dsh-skin-gallery` 即可安装。

**方式三：GitHub Release（手动）**

下载仓库 Release 里的 `dsh-skin-gallery-<版本>.zip`，解压后，在 **插件** → **添加插件** → 选择解压出来的文件夹。

装完刷新页面，右下角会出现「🐳 皮肤」按钮。

## 使用

点右下角按钮 → 弹出菜单：

- **深浅色**（菜单顶部）：浅色 / 深色 / 跟随系统，一键切换；皮肤按 DSH 的明暗属性 `body[data-ds-dark-theme]` 自行投影深浅两套配色，选择存在 `localStorage` 的 `dsh-skin-gallery.scheme` 里
- **默认皮肤**：关掉所有装饰，回到原版
- **鱼娘 · 深海**：蓝白海面 + 鲸鱼娘轮播

按钮上会显示当前深浅色的图标（☀ / 🌙 / 🌓）



## 文件

| 文件 | 作用 |
| --- | --- |
| `index.js` | Host 半边，空实现 |
| `client.js` | 全部视觉与交互：皮肤登记表、样式、菜单、装饰层 |
| `cordis.patch.yml` | 把插件插进配置 |

## 已知限制

- 发送键的样式用 `aria-label` / `type=submit` 兜底，不同版本界面如果改了 DOM，可能命中不到
- 只验证过 Web 端
