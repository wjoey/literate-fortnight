# dsh-skin-gallery

给 DeepSeek Harness Web 界面用的皮肤包。内置「鱼娘 · 深海」，右下角按钮打开菜单，可切回默认皮肤或切换其它主题。

## 它做了什么

- 只覆盖 `--dsw-alias-*` 语义色令牌，不改布局、不动组件结构
- 装饰层用 `position: fixed` + `pointer-events: none`，永远不会挡住点击
- 鱼娘以 `body` 背景水印的形式轮播，天然在所有面板之下
- 卸载或切回默认时，样式和 DOM 全部回收，不留痕迹

## 安装

在 DSH 里把本目录作为本地插件添加（**插件** → **添加插件** → 选择这个文件夹），或：

```js
plugin_manager({ action: 'install_bundle', target: '<这个目录的绝对路径>' })
```

装完刷新页面，右下角会出现「🐳 皮肤」按钮。

## 使用

点右下角按钮 → 弹出菜单：

- **深浅色**（菜单顶部）：浅色 / 深色 / 跟随系统，一键切换；走宿主 `theme` 服务，切换后整个界面（含皮肤两套配色）立即跟着变，选择存在 DSH 的主题设置里
- **默认皮肤**：关掉所有装饰，回到原版
- **鱼娘 · 深海**：蓝白海面 + 鲸鱼娘轮播

按钮上会显示当前深浅色的图标（☀ / 🌙 / 🌓）。皮肤选择存在 `localStorage` 的 `dsh-skin-gallery.active` 里，刷新后保持。

## 加一套新皮肤

皮肤全部登记在 `client.js` 顶部的 `SKINS` 数组里：

```js
const SKINS = [
  { id: 'default', name: '默认皮肤', desc: '不带任何装饰的原版界面' },
  { id: 'yuniang', name: '鱼娘 · 深海', desc: '蓝白海面 + 鲸鱼娘轮播', own: true },
];
```

加一套新皮肤需要三步：

1. 往 `SKINS` 里加一条：`{ id: 'sakura', name: '樱花 · 春日', desc: '...' }`
2. 写它的 CSS，所有选择器统一以 `html[data-dsh-skin='sakura']` 开头
3. 如果需要挂载装饰组件，在 `SkinMenu` 的 `showDeco` 判断里复用现有的挂载逻辑

菜单是按 `SKINS` 自动渲染的，不用改 UI。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.js` | Host 半边，空实现 |
| `client.js` | 全部视觉与交互：皮肤登记表、样式、菜单、装饰层 |
| `cordis.patch.yml` | 把插件插进配置 |

## 已知限制

- 发送键的样式用 `aria-label` / `type=submit` 兜底，不同版本界面如果改了 DOM，可能命中不到
- 只验证过 Web 端
