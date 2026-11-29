<div align="center">

# Freeform Drawer Board for Obsidian

**Turn your Obsidian vault into an Apple Freeform–style spatial drawer board with live animated backlink cables.**

[![Obsidian](https://img.shields.io/badge/Obsidian-1.4%2B-7C3AED?style=flat-square&logo=obsidian&logoColor=white)](https://obsidian.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](./LICENSE)
[![Offline](https://img.shields.io/badge/100%25%20Local-Zero%20Cloud-3B82F6?style=flat-square)](#privacy--local-first)
[![Version](https://img.shields.io/badge/Release-v1.0.0-F59E0B?style=flat-square)](https://github.com/yonhenn/obsidian-freeform-drawer/releases)

**English** · [简体中文](./README_CN.md)

<br />

![Freeform Drawer Board Live Demo](./docs/media/demo.gif)

</div>

---

## ✨ Why Freeform Drawer Board?

Obsidian's built-in **Graph View** becomes an unreadable hairball once your vault grows past a few hundred notes, while deep nested folders hide cross-domain connections.

**Freeform Drawer Board** brings **progressive disclosure** to spatial knowledge management — right inside Obsidian:

- **Collapsed by default** → See your entire vault's macro structure and cross-topic link density at a glance.
- **Pull open any drawer** → Browse organized shelves, filter locally, and inspect notes without leaving the spatial overview.
- **Click any note** → Watch live animated Bezier cables light up across drawers, with collapsed targets bundled cleanly into `+N` badges and open drawers wired card-to-card.
- **Drag drawers freely** → Every cable flexes and tracks in real time, and your custom spatial layout persists automatically.

![Before vs After Architecture](./docs/media/04-before-after-architecture.png)

---

## 🚀 Key Features

- **🗂️ Automatic Spatial Drawers** — Reads your live Obsidian vault (`vault.getMarkdownFiles()` + `metadataCache.resolvedLinks`) with zero setup or external scripts. Group drawers by **Top-Level Folders** (subfolders become collapsible shelves) or **Primary Tag**.
- **⚡ Live Animated Bezier Cables** — Hover or click any note to reveal bidirectional cross-drawer connections. Unlinked drawers softly dim to eliminate visual noise.
- **🔍 Global Instant Search & Split-Pane Jump** — Search across thousands of notes by title, tag, or path; fly straight to the matching drawer and open the Markdown note side-by-side in a split pane (`Open in Split Pane ↗` or double-click any note).
- **🖥️ Retina-Sharp at Every Zoom Level** — Uses integer camera translation + native CSS `zoom` with SVG `viewBox` calibration (instead of GPU-bitmap `transform: scale()`), keeping typography, borders, and Bezier cables razor-sharp on macOS Retina and Windows HiDPI displays from 35% to 200%.
- **💾 Persistent Freeform Layout** — Drag drawer headers anywhere on the infinite dot-grid canvas; positions are automatically saved and can be reset anytime.
- **🎨 Native Obsidian Theme Sync** — Built directly with Obsidian's CSS theme variables; seamlessly adapts to Dark Mode, Light Mode, and community themes.
- **🌐 Built-in Local HTML Viewer (Optional)** — Open local `.html` / `.htm` files (custom dashboards, generated boards) directly inside Obsidian tabs with live theme sync and `obsidian://open` split-pane link interception.
- **🌍 Bilingual Interface** — Auto-detects Obsidian's locale (`English` / `简体中文`) with manual override in Settings.

---

## 📸 Screenshots

| Panoramic 12-Drawer Overview | Cross-Drawer Glowing Cables & Inspector |
| :---: | :---: |
| ![Panoramic Overview](./docs/media/01-cover-dark-overview.png) | ![Glowing Cables Spotlight](./docs/media/02-drawer-cables-spotlight.png) |

### Native Obsidian Split-Pane Workflow

![Obsidian Native Plugin Split Pane](./docs/media/03-obsidian-native-plugin.png)

---

## 📦 Installation

### Option 1: Install via BRAT (Recommended — 1 Click)

1. Install the [BRAT](https://github.com/TfTHacker/obsidian42-brat) community plugin in Obsidian.
2. Open **Settings → BRAT → Add Beta plugin**.
3. Paste this repository URL:
   ```text
   https://github.com/yonhenn/obsidian-freeform-drawer
   ```
4. Click **Add Plugin**, then enable **Freeform Drawer Board** in **Settings → Community plugins**.

### Option 2: Manual Installation from Releases

1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest GitHub Release](https://github.com/yonhenn/obsidian-freeform-drawer/releases/latest).
2. Copy them into your vault at:
   ```text
   <YourVault>/.obsidian/plugins/freeform-drawer-board/
   ```
3. Reload Obsidian and enable **Freeform Drawer Board** in **Settings → Community plugins**.

---

## 🎮 Usage & Shortcuts

Click the **Grid icon** in the left Ribbon (or run **`Open Freeform Drawer Board`** from the Command Palette `Cmd/Ctrl + P`).

| Action | Gesture / Shortcut |
| :--- | :--- |
| Pan canvas | Drag empty dot-grid background |
| Zoom around cursor | Mouse wheel or macOS trackpad pinch |
| Reset to crisp 100% | Press `0` or click the zoom percentage readout |
| Zoom in / out | Press `+` / `-` |
| Fit entire board to viewport | Press `F` or click **Fit All** |
| Reposition a drawer | Drag the drawer header bar (auto-saved) |
| Highlight cross-drawer links | Hover or click any note chip / row |
| Open Markdown note in split pane | Double-click a note row, or click **Open in Split Pane ↗** in the Inspector |

---

## ⚙️ Settings

Open **Settings → Freeform Drawer Board** to customize:

- **Drawer grouping strategy**: Top-level folders (default) or Primary `#tag`
- **Maximum drawers**: Cap total drawers (`4–24`, default `16`) so small overflow folders merge neatly
- **Excluded folders**: Comma-separated folder prefixes to ignore (e.g. `assets, attachments`)
- **Archive / Journal keywords**: Drawer keywords controlled by the toolbar toggle to keep archive noise folded away
- **Interface language**: `Auto`, `English`, or `简体中文`
- **Built-in HTML file viewer**: Toggle opening `.html`/`.htm` files directly inside Obsidian tabs
- **Reset saved positions**: Restore default grid coordinates in one click

---

## 🔒 Privacy & Local-First

- **100% local & offline**: Zero network requests, zero telemetry, zero external CDN dependencies.
- All vault scanning uses Obsidian's built-in in-memory `Vault` and `MetadataCache` APIs.
- All screenshots and demo media in this repository use a synthetic sample vault (`SecondBrain`) with zero personal notes.

---

## 📄 License

[MIT](./LICENSE) © [yonhenn](https://github.com/yonhenn)
