<div align="center">

# Obsidian 无边记抽屉白板 (Freeform Drawer Board)

**把你的 Obsidian 知识库变成 Apple「无边记」风格的抽屉式空间白板，支持动态跨抽屉双链与原生分屏直达。**

[![Obsidian](https://img.shields.io/badge/Obsidian-1.4%2B-7C3AED?style=flat-square&logo=obsidian&logoColor=white)](https://obsidian.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./LICENSE)
[![Offline](https://img.shields.io/badge/100%25%20%E6%9C%AC%E5%9C%B0%E7%A6%BB%E7%BA%BF-%E9%9B%B6%E4%BA%91%E7%AB%AF-3B82F6?style=flat-square)](#%E9%9A%90%E7%A7%81%E4%B8%8E%E6%9C%AC%E5%9C%B0%E4%BC%98%E5%85%88)
[![Version](https://img.shields.io/badge/Release-v1.0.0-F59E0B?style=flat-square)](https://github.com/yonhenn/obsidian-freeform-drawer/releases)

[English](./README.md) · **简体中文**

<br />

![无边记抽屉白板动态演示](./docs/media/demo.gif)

</div>

---

## ✨ 为什么要做这个插件？

当 Obsidian 笔记数量超过几百甚至几千篇后，传统视图往往会遇到两个痛点：
- **自带关系图谱（Graph View）变成一团毛线球**，完全看不清知识结构与模块边界；
- **深层嵌套文件夹割裂了跨领域联系**，记完即吃灰，很难一眼看到不同主题之间的真实双链。

**Freeform Drawer Board** 将 Apple「无边记」的自由画布手感与**抽屉式渐进披露**直接带进 Obsidian：

- **默认收起态**：一眼看清全库宏观主题模块与跨抽屉双链数量；
- **点击拉开抽屉**：在白板内按子目录/标签分层浏览与筛选，几千篇笔记也不卡顿；
- **点选任意笔记**：跨抽屉彩色动态贝塞尔连线瞬间亮起——未展开抽屉自动聚合为 `+N 条` 胶囊，展开后秒变卡片到卡片的精准连线；
- **自由拖拽排版**：像无边记一样随意拖动抽屉顶栏，所有连线实时弹性跟随，位置自动持久化保存。

![重构前后与工作流架构对比](./docs/media/04-before-after-architecture.png)

---

## 🚀 核心特性

- **🗂️ 开箱即用，实时读取你的库**：直接调用 Obsidian 原生 `Vault` 与 `MetadataCache` API，零外部脚本、零配置即可把当前知识库映射为空间抽屉（支持按**一级目录**或**主标签**自动分组）。
- **⚡ 动态贝塞尔双向连线**：悬停或点击任意笔记即点亮全部跨领域双向关联，无关抽屉自动淡化降噪。
- **🔍 全局秒搜 + 右侧分屏直达原文**：按标题、标签或路径秒搜全库，自动飞向对应抽屉并展开定位；双击笔记或点击「右侧分屏打开 ↗」直接对照阅读 Markdown 原文。
- **🖥️ macOS Retina / HiDPI 全缩放清晰不糊**：摒弃容易发虚的 GPU 位图缩放（`transform: scale()`），改用外层整数像素平移 + 内层原生 CSS `zoom` 与 SVG `viewBox` 校准，无论缩小到全景还是放大至 200%，中文字体与曲线连线始终锐利。
- **💾 空间布局自动记忆**：手动拖拽摆放的抽屉坐标自动保存，也支持一键恢复默认网格。
- **🎨 完美跟随 Obsidian 主题**：完全基于 Obsidian 原生 CSS 主题变量构建，深色模式、浅色模式与第三方社区主题无缝融合。
- **🌐 附带内置本地 HTML 预览器（可选）**：支持在 Obsidian 标签页内直接渲染本地 `.html` / `.htm` 交互看板，实时同步暗/亮色主题并拦截 `obsidian://open` 链接一键分屏跳回笔记。
- **🌍 中英双语自适应**：自动识别 Obsidian 界面语言（中文 / 英文），也可在设置中手动切换。

---

## 📸 界面预览

| 12 主题抽屉全景视图 | 跨抽屉动态贝塞尔连线 + 右侧摘要面板 |
| :---: | :---: |
| ![全景视图](./docs/media/01-cover-dark-overview.png) | ![动态连线特写](./docs/media/02-drawer-cables-spotlight.png) |

### Obsidian 原生工作区 + 右侧分屏对照阅读

![Obsidian 原生插件分屏效果](./docs/media/03-obsidian-native-plugin.png)

---

## 📦 安装方式

### 方式一：通过 BRAT 一键安装（最推荐）

1. 在 Obsidian 社区插件市场安装并启用 [BRAT](https://github.com/TfTHacker/obsidian42-brat)。
2. 打开 **设置 → BRAT → Add Beta plugin**。
3. 粘贴本仓库地址：
   ```text
   https://github.com/yonhenn/obsidian-freeform-drawer
   ```
4. 点击 **Add Plugin**，再在 **设置 → 第三方插件** 中开启 **Freeform Drawer Board** 即可。

### 方式二：手动下载 Release 安装

1. 前往 [GitHub Releases 最新版本](https://github.com/yonhenn/obsidian-freeform-drawer/releases/latest) 下载 `main.js`、`manifest.json`、`styles.css` 三个文件。
2. 放入你的笔记库插件目录：
   ```text
   <你的笔记库>/.obsidian/plugins/freeform-drawer-board/
   ```
3. 重启 Obsidian 或刷新插件列表，启用 **Freeform Drawer Board**。

---

## 🎮 交互操作与快捷键

点击左侧边栏的 **网格图标**，或按 `Cmd/Ctrl + P` 打开命令面板运行 **`打开无边记抽屉白板`**。

| 操作 | 手势 / 快捷键 |
| :--- | :--- |
| 平移画布 | 鼠标按住空白点阵区拖拽 |
| 以光标为中心无级缩放 | 鼠标滚轮 / macOS 触控板双指捏合 |
| 一键恢复 100% 像素级清晰 | 按 `0` 或点击底部缩放百分比数字 |
| 放大 / 缩小 | 按 `+` / `-` |
| 适应全景 | 按 `F` 或点击顶部「适应全景」 |
| 自由调整抽屉位置 | 拖动任意抽屉顶栏（自动保存坐标） |
| 高亮跨抽屉双向连线 | 悬停或单击任意笔记卡片/标签 |
| 右侧分屏打开 Markdown 原文 | 双击任意笔记行，或在右侧详情栏点击「右侧分屏打开 ↗」 |

---

## ⚙️ 插件设置项

在 **设置 → 无边记抽屉白板** 中可按需调整：

- **抽屉分组方式**：按一级目录（子目录自动成层）或按主标签分组
- **最大抽屉数量**：`4–24`（默认 `16`），超出部分自动合并进「其他目录」防止杂乱
- **排除目录**：忽略附件目录（如 `assets, attachments`）
- **归档/日记识别关键词**：一键控制归档和日记抽屉的显隐降噪
- **界面语言**：自动跟随 Obsidian / English / 简体中文
- **内置 HTML 文件预览**：开关 `.html` / `.htm` 文件的原生标签页渲染能力
- **重置坐标**：一键清除自定义拖拽位置恢复默认网格

---

## 🔒 隐私与本地优先

- **100% 本地离线运行**：零网络请求、零埋点遥测、零外部 CDN 依赖；
- 全部笔记索引仅在本地内存中通过 Obsidian 官方 API 读取，不修改你的任何 Markdown 文件；
- 本仓库中展示的所有动图与截图均基于完全脱敏合成的示例知识库（`SecondBrain`）生成，不包含任何真实个人笔记。

---

## 📄 开源协议

[MIT](./LICENSE) © [yonhenn](https://github.com/yonhenn)
