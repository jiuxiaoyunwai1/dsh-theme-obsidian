# Obsidian AnuPpuccin Theme for DeepSeek Harness

把 Obsidian 中 **AnuPpuccin / Catppuccin** 的视觉风格带到 DeepSeek Harness 的 Web UI：
Catppuccin Mocha 深色、可选 Atom Light / Solarized Light 浅色、Workspace Cards 圆角卡片布局，以及可调的界面缩放。

- 版本：**1.4.4**
- 面向：**DeepSeek Harness Desktop 0.3.x**（Web 客户端插件）
- 已在 Windows 桌面端实机验证；macOS 的 `data-platform="darwin"` 样式已适配，但未在真实 Mac 上实机验证。
- 纯客户端主题：不改 DSH 安装、不改会话内容，不联网。

## 安装（macOS）

1. 下载 **[dsh-theme-obsidian-1.4.4.zip](https://github.com/jiuxiaoyunwai1/dsh-theme-obsidian/releases/latest)**（或在本仓库点 **Code → Download ZIP**）。
2. 解压到固定位置，例如 `~/DSH-Plugins/dsh-theme-obsidian/`。确认该文件夹里有 `package.json`、`cordis.patch.yml`、`client.js`、`index.js`。
3. 打开 **DeepSeek Harness Desktop → Plugins（插件）→ Add plugin（添加插件）**，选择解压出来的 **`dsh-theme-obsidian` 文件夹**（不是里面的 `client.js`）。
4. 在 Plugins 列表里启用 **Obsidian AnuPpuccin 主题**。若当前已打开的窗口没有立即更新，重启一次 DeepSeek Harness。
5. 打开 **Settings → General → Preferences**，可看到主题追加的两项设置：
   - **浅色模式配色 / Light palette**：`Atom 浅色` 或 `Solarized 浅色`
   - **界面缩放 / Interface zoom**：75%–150%，5% 一档，可恢复 100%

> 这是 DSH 的本地目录 bundle（`dsh.bundle` + `dsh.client`），不是 npm 包安装，也不需要安装 Obsidian。请保留解压后的文件夹位置，不要安装后马上删除它。

卸载：在 **Plugins** 中关闭或移除 **Obsidian AnuPpuccin 主题** 即可，DSH 自带的配色、字号与布局会恢复。

## 功能

### 1. 深浅色配色

- **深色（Dark）**：Catppuccin Mocha，rosewater `#f5e0dc` 强调色。
- **浅色（Light）**：在 **设置 → 通用 → 偏好设置 → 浅色模式配色** 中选择：
  - **Atom Light**：背景 `#fafafa`、文字 `#383a42`、强调色 `#3d74f6`（AnuPpuccin 的 `ctp-atom-light`）
  - **Solarized Light**：背景 `#fdf6e3`、文字 `#002b36`、rosewater 橙 `#e38359`
- 配色取自 AnuPpuccin 1.6.0 的 palette；切换只影响 Light 模式，Dark 固定为 Mocha。
- 选择保存于 `localStorage` 键 `dsh.obsidian-theme.lightPalette`（默认 `atom`）。

### 2. Workspace Layout = Cards

参考 AnuPpuccin Style Settings 的 **Workspace Layout variant → Cards**：

- **左侧栏、主对话区、右侧栏（包括文件预览所在的 DockKit 右侧面板）**都是独立卡片：
  - 背景：`base`
  - 圆角：16px
  - 描边：1px `surface0`
  - 阴影：轻微 `0 3px 4px`
  - 卡片之间露出 **crust** 背景作为 8px 间隙
- 左侧 **工作区 / 会话列表** 仍是淡紫色胶囊卡片：折叠态 lavender 8% 填充 / 23% 内描边，展开态 accent 13% / 46%。
- **对话 / 轨迹** 选项卡：描边胶囊，选中态 accent 填充。
- 右侧栏收起时不会残留空白卡片。
- 在 **界面缩放 ≠ 100%** 时，插件会按实际列位置重新定位左右分栏的拖拽手柄，并把命中范围扩到整个可见间隙；悬停/拖拽时显示一条细竖条。

### 3. 界面缩放

- **设置 → 通用 → 偏好设置 → 界面缩放**：原生滑块 + `−` / `+` + 百分比读数 + **恢复 100%**。
- 范围 75%–150%，步长 5%，默认 100%。
- 保存于 `localStorage` 键 `dsh.obsidian-theme.uiZoom`，只影响当前浏览器/窗口，不改变 Electron 其他窗口。
- 不对对话或 DSH 的字体大小设置做改动。

### 4. 兼容性与已知限制

- 本版本按 **DSH `0.3.0-rc.4`** 的客户端 DOM 与 CSS Module 类名编写；用到的稳定后缀包括
  `_frame`、`_sidebarCol`、`_centerCol`、`_rightbarCol`、`_tabHost`、`_handle`，
  以及 `data-chat-*`、`data-dockkit-*`、`data-sidebar-right-*` 等属性。
- DSH 升级后若布局类名改变，卡片/分栏拖拽手柄相关样式可能需要更新。
- macOS 适配覆盖了 `data-platform="darwin"` 下的半透明侧栏、主栏分隔线与右侧轨道底色，使用同一套不透明卡片样式；但只做了 Windows 实机验证。若 Mac 上有偏差，请附 DSH 版本与截图反馈。
- 主题不修改 Obsidian，不注入脚本到其他应用，不发送网络请求。

## 文件

- `client.js` — 调色板、主题 token、Cards 布局、设置行与界面缩放逻辑
- `index.js` — Host 端空入口（`apply() {}`）
- `cordis.patch.yml` — 向 profile 插入主题插件行
- `package.json` — `dsh.bundle` / `dsh.client` 声明与导出入口
- `locale/en.json`, `locale/zh.json` — 插件管理器的标题与描述
- `icon.svg` — 月牙主题图标

## 存储

主题仅使用以下两个 `localStorage` 键：

| Key | 值 | 说明 |
|---|---|---|
| `dsh.obsidian-theme.lightPalette` | `atom` / `solarized` | 浅色模式配色，默认 `atom` |
| `dsh.obsidian-theme.uiZoom` | `1`–`1.5`（步长 0.05） | 界面缩放，默认 `1` |

DSH 的外观选择（Dark / Light / System）与字体大小仍由 DSH 自己的 `ui-theme` 设置管理。

## 来源与致谢

- 配色与布局理念来自 [AnuPpuccin](https://github.com/AnubisNekhem/AnuPpuccin)（Catppuccin 主题）以及 [Catppuccin](https://github.com/catppuccin/catppuccin)。
- 这是为 DeepSeek Harness 重新编写的主题插件，不包含 AnuPpuccin 的 Obsidian 插件代码。
