"use strict";

const { Plugin, ItemView, FileView, PluginSettingTab, Setting, Notice } = require("obsidian");

const VIEW_TYPE_FREEFORM = "freeform-drawer-board-view";
const VIEW_TYPE_HTML = "freeform-html-viewer-view";

const PALETTE = [
  "#8B5CF6", "#3B82F6", "#06B6D4", "#10B981",
  "#84CC16", "#F59E0B", "#F97316", "#EF4444",
  "#EC4899", "#6366F1", "#14B8A6", "#64748B",
];

const DEFAULT_SETTINGS = {
  groupBy: "folders", // "folders" | "tags"
  maxDrawers: 16,
  excludedFolders: ".obsidian, assets, attachments, .trash",
  utilityKeywords: "archive, journal, daily, inbox, templates",
  language: "auto", // "auto" | "en" | "zh"
  enableHtmlViewer: true,
  savedPositions: {},
};

const I18N = {
  en: {
    boardTitle: "Freeform Drawer Board",
    stats: (notes, links, drawers) => `${notes} notes · ${links} bidirectional links · ${drawers} spatial drawers`,
    searchPlaceholder: "Search all vault notes, tags, or folders…",
    expandCore: "Expand Core",
    collapseAll: "Collapse All",
    resetLayout: "Reset Layout",
    refresh: "Refresh",
    showUtility: "Archive / Journals",
    macroLines: "Macro Links",
    zoom100: "100% Crisp",
    fitAll: "Fit All",
    pullOpen: "Open ▾",
    closeDrawer: "Close ▴",
    notesCount: (n) => `${n} notes`,
    linksCount: (n) => `${n} links`,
    filterInDrawer: (title, n) => `Filter inside "${title}" (${n})…`,
    noMatches: "No matching notes",
    expandMore: (n) => `Show ${n} more notes…`,
    focused: (title, n) => `Focused: ${title} (${n} links)`,
    clearFocus: "Clear Focus",
    zoomHint: "Drag canvas to pan · Scroll / pinch to zoom · Click % for 100% · Drag drawer headers freely",
    excerptLabel: "Excerpt",
    tagsLabel: "Tags",
    pathLabel: "Vault Path",
    openSplit: "Open in Split Pane ↗",
    openCurrent: "Open Here",
    openLinkedDrawers: "Open Linked Drawers",
    noDirectLinks: "No direct bidirectional links yet.",
    loadingExcerpt: "Loading preview…",
    emptyExcerpt: "(Empty note or frontmatter only)",
    plusLinks: (n) => `+${n}`,
    rootDrawer: "Root Notes",
    otherFolders: "Other Folders",
    untaggedDrawer: "Untagged",
    overviewShelf: "Overview",
    openExternal: "Open in Browser ↗",
    cmdOpenBoard: "Open Freeform Drawer Board",
    cmdRefreshBoard: "Refresh Freeform Drawer Board",
    settingsHeading: "Freeform Drawer Board Settings",
    setGroupByName: "Drawer grouping strategy",
    setGroupByDesc: "Choose how your vault notes are grouped into spatial drawers.",
    setGroupFolders: "Top-level folders (subfolders become shelves)",
    setGroupTags: "Primary tag (notes grouped by first tag)",
    setMaxDrawersName: "Maximum drawers",
    setMaxDrawersDesc: "Smaller folders/tags beyond this limit are merged cleanly into an overflow drawer.",
    setExcludedName: "Excluded folders",
    setExcludedDesc: "Comma-separated folder prefixes to ignore (e.g. assets, attachments).",
    setUtilityName: "Archive / Journal keywords",
    setUtilityDesc: "Comma-separated drawer name keywords toggled by the Archive/Journals toolbar switch.",
    setLangName: "Interface language",
    setLangDesc: "Auto detects Obsidian locale, or override explicitly.",
    setHtmlViewerName: "Built-in HTML file viewer",
    setHtmlViewerDesc: "Open local .html/.htm files inside Obsidian tabs with live theme sync (reload plugin to toggle).",
    setResetPosName: "Saved drawer coordinates",
    setResetPosDesc: "Clear your manually dragged drawer positions and restore the default grid.",
    setResetPosBtn: "Reset Positions",
    noticeReset: "Drawer positions reset to default grid.",
  },
  zh: {
    boardTitle: "无边记抽屉白板",
    stats: (notes, links, drawers) => `全库 ${notes} 篇笔记 · ${links} 条真实双向链接 · ${drawers} 个可拖拽抽屉`,
    searchPlaceholder: "全局搜索全库笔记 / 标签 / 目录（自动拉开对应抽屉）…",
    expandCore: "展开核心抽屉",
    collapseAll: "全部收起",
    resetLayout: "重置排版",
    refresh: "刷新数据",
    showUtility: "归档/日记",
    macroLines: "宏观连线",
    zoom100: "100% 清晰",
    fitAll: "适应全景",
    pullOpen: "拉开抽屉 ▾",
    closeDrawer: "收起 ▴",
    notesCount: (n) => `${n} 篇笔记`,
    linksCount: (n) => `${n} 条关联`,
    filterInDrawer: (title, n) => `在「${title}」内筛选 (${n} 篇)…`,
    noMatches: "无匹配笔记",
    expandMore: (n) => `展开剩余 ${n} 篇…`,
    focused: (title, n) => `已选中：${title}（${n} 条双向关联）`,
    clearFocus: "清除连线聚焦",
    zoomHint: "拖拽空白平移 · 滚轮/双指缩放 · 点击百分比恢复 100% · 拖动抽屉顶栏自由摆放",
    excerptLabel: "内容预览",
    tagsLabel: "标签",
    pathLabel: "Vault 路径",
    openSplit: "右侧分屏打开 ↗",
    openCurrent: "当前页打开",
    openLinkedDrawers: "拉开全部关联抽屉",
    noDirectLinks: "该笔记暂无直接双链。",
    loadingExcerpt: "正在加载摘要…",
    emptyExcerpt: "（暂无正文内容，点击上方按钮打开笔记）",
    plusLinks: (n) => `+${n} 条`,
    rootDrawer: "根目录笔记",
    otherFolders: "其他目录",
    untaggedDrawer: "未分类标签",
    overviewShelf: "总览",
    openExternal: "外部浏览器打开 ↗",
    cmdOpenBoard: "打开无边记抽屉白板 (Freeform Drawer Board)",
    cmdRefreshBoard: "刷新无边记抽屉白板数据",
    settingsHeading: "无边记抽屉白板设置",
    setGroupByName: "抽屉分组方式",
    setGroupByDesc: "决定如何把当前知识库的笔记归类到空间抽屉中。",
    setGroupFolders: "按一级目录分组（子目录自动成为抽屉内分层）",
    setGroupTags: "按主标签分组（按笔记首个标签自动归类）",
    setMaxDrawersName: "最大抽屉数量",
    setMaxDrawersDesc: "超出数量的零碎小目录会自动收纳进「其他目录」抽屉，保持画布整洁。",
    setExcludedName: "排除目录",
    setExcludedDesc: "用英文逗号分隔要忽略的目录前缀（例如 assets, attachments）。",
    setUtilityName: "归档/日记识别关键词",
    setUtilityDesc: "匹配这些关键词的抽屉会由工具栏「归档/日记」开关统一控制显隐。",
    setLangName: "界面语言",
    setLangDesc: "默认跟随 Obsidian 语言，也可手动指定中文或英文。",
    setHtmlViewerName: "内置 HTML 文件预览",
    setHtmlViewerDesc: "允许在 Obsidian 标签页中直接渲染本地 .html/.htm 文件并同步主题（切换后重载生效）。",
    setResetPosName: "已保存的抽屉位置",
    setResetPosDesc: "清除手工拖拽过的抽屉坐标，恢复默认网格布局。",
    setResetPosBtn: "重置坐标",
    noticeReset: "已恢复默认抽屉网格布局。",
  },
};

function resolveStrings(langSetting) {
  if (langSetting === "zh") return I18N.zh;
  if (langSetting === "en") return I18N.en;
  let loc = "en";
  try {
    loc = (window.localStorage && window.localStorage.getItem("language")) ||
      (window.moment && typeof window.moment.locale === "function" ? window.moment.locale() : "") ||
      navigator.language || "en";
  } catch (_) {}
  return String(loc).toLowerCase().startsWith("zh") ? I18N.zh : I18N.en;
}

function parseCsvList(str) {
  return String(str || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

function pickDrawerIcon(name) {
  const s = String(name || "").toLowerCase();
  if (/concept|hub|moc|index|概念|中枢|索引/.test(s)) return "★";
  if (/zettel|card|atomic|卡片/.test(s)) return "🧩";
  if (/project|work|app|项目/.test(s)) return "🚀";
  if (/journal|daily|diary|log|日记|复盘/.test(s)) return "📅";
  if (/archive|old|cold|backup|归档/.test(s)) return "🗄️";
  if (/ai|agent|llm|ml|gpt|模型/.test(s)) return "🤖";
  if (/code|dev|prog|tech|eng|开发|工程|编程/.test(s)) return "💻";
  if (/sec|sys|kernel|linux|net|ops|infra|安全|运维|网络/.test(s)) return "⚙️";
  if (/design|ui|ux|art|设计|交互/.test(s)) return "🎨";
  if (/data|stat|math|quant|数据|统计|量化/.test(s)) return "📊";
  if (/book|read|paper|study|learn|知识|论文|阅读|学习/.test(s)) return "📖";
  if (/pkm|note|think|idea|双链|思维/.test(s)) return "🧠";
  return "📁";
}

function stripMarkdownPreview(raw) {
  let text = String(raw || "");
  if (text.startsWith("---")) {
    const endIdx = text.indexOf("\n---", 3);
    if (endIdx !== -1) text = text.slice(endIdx + 4);
  }
  text = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[\[[^\]]+\]\]/g, "")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^[-*+>\s]+/gm, "")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > 260 ? text.slice(0, 260) + "…" : text;
}

function extractNoteTags(cache) {
  const out = [];
  const seen = new Set();
  const pushTag = (t) => {
    const clean = String(t || "").replace(/^#/, "").trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  };
  if (cache && cache.frontmatter) {
    const fmTags = cache.frontmatter.tags || cache.frontmatter.tag || cache.frontmatter.keywords;
    if (Array.isArray(fmTags)) fmTags.forEach(pushTag);
    else if (typeof fmTags === "string") fmTags.split(/[,\s]+/).forEach(pushTag);
  }
  if (cache && Array.isArray(cache.tags)) {
    for (const t of cache.tags) pushTag(t.tag);
  }
  return out;
}

/**
 * Dynamically scans the user's live Obsidian vault via Vault + MetadataCache APIs.
 * Zero disk writes, zero external dependencies, instant even for 5,000+ notes.
 */
function scanVaultData(app, settings, t) {
  const excluded = parseCsvList(settings.excludedFolders);
  const utilKws = parseCsvList(settings.utilityKeywords);
  const files = app.vault.getMarkdownFiles().filter((f) => {
    const lp = f.path.toLowerCase();
    return !excluded.some((ex) => lp === ex || lp.startsWith(ex + "/"));
  });

  // Step 1: Assign preliminary group key + shelf per file
  const bucketCounts = new Map();
  const rawItems = [];

  for (const f of files) {
    const cache = app.metadataCache.getFileCache(f);
    const tags = extractNoteTags(cache);
    const parts = f.path.split("/");
    let groupKey;
    let shelfName;

    if (settings.groupBy === "tags") {
      groupKey = tags.length ? `#${tags[0].split("/")[0]}` : t.untaggedDrawer;
      shelfName = parts.length > 1 ? parts[0] : t.overviewShelf;
    } else {
      if (parts.length === 1) {
        groupKey = t.rootDrawer;
        shelfName = t.overviewShelf;
      } else {
        groupKey = parts[0];
        shelfName = parts.length >= 3 ? parts[1] : t.overviewShelf;
      }
    }

    bucketCounts.set(groupKey, (bucketCounts.get(groupKey) || 0) + 1);
    rawItems.push({ file: f, groupKey, shelfName, tags });
  }

  // Step 2: Cap drawer count cleanly by merging smallest tail buckets into "Other Folders"
  const maxD = Math.max(4, Math.min(24, Number(settings.maxDrawers) || 16));
  const sortedBuckets = [...bucketCounts.entries()].sort((a, b) => b[1] - a[1]);
  const keepSet = new Set(sortedBuckets.slice(0, maxD).map((x) => x[0]));
  const hasOverflow = sortedBuckets.length > maxD;

  // Sort kept drawers nicely (utility drawers moved to right/end, rest alphabetical for clean 00/10/20 ordering)
  const isUtilName = (name) => utilKws.some((k) => name.toLowerCase().includes(k));
  const keptNames = [...keepSet].sort((a, b) => {
    const ua = isUtilName(a) ? 1 : 0;
    const ub = isUtilName(b) ? 1 : 0;
    if (ua !== ub) return ua - ub;
    return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
  });
  if (hasOverflow) keptNames.push(t.otherFolders);

  const drawerIdxByName = new Map();
  const drawers = keptNames.map((name, idx) => {
    drawerIdxByName.set(name, idx);
    const cols = keptNames.length <= 6 ? 3 : 4;
    return {
      id: `drawer-${idx}`,
      key: name,
      title: name,
      icon: pickDrawerIcon(name),
      color: PALETTE[idx % PALETTE.length],
      isUtility: isUtilName(name),
      col: idx % cols,
      row: Math.floor(idx / cols),
      total: 0,
      shelvesCount: 0,
      topTags: [],
    };
  });

  // Step 3: Build Nodes
  const nodes = [];
  const pathToIdx = new Map();
  const drawerTagsCounter = drawers.map(() => new Map());
  const drawerShelvesSet = drawers.map(() => new Set());

  for (const item of rawItems) {
    let dName = keepSet.has(item.groupKey) ? item.groupKey : t.otherFolders;
    let shelf = item.shelfName;
    if (!keepSet.has(item.groupKey)) {
      shelf = item.groupKey;
    }
    const dIdx = drawerIdxByName.get(dName);
    const idx = nodes.length;
    pathToIdx.set(item.file.path, idx);
    drawers[dIdx].total++;
    drawerShelvesSet[dIdx].add(shelf);
    for (const tg of item.tags) {
      drawerTagsCounter[dIdx].set(tg, (drawerTagsCounter[dIdx].get(tg) || 0) + 1);
    }
    nodes.push({
      idx,
      title: item.file.basename,
      path: item.file.path,
      file: item.file,
      drawer: dIdx,
      shelf,
      tags: item.tags,
      deg: 0,
    });
  }

  for (let i = 0; i < drawers.length; i++) {
    drawers[i].shelvesCount = drawerShelvesSet[i].size;
    drawers[i].topTags = [...drawerTagsCounter[i].entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map((x) => x[0]);
  }

  // Step 4: Build real bidirectional edges from Obsidian's resolvedLinks
  const adj = Array.from({ length: nodes.length }, () => []);
  const edgePairSet = new Set();
  const drawerPairCounts = new Map();
  const resolved = (app.metadataCache && app.metadataCache.resolvedLinks) || {};

  for (const srcPath of Object.keys(resolved)) {
    const u = pathToIdx.get(srcPath);
    if (u === undefined) continue;
    const targets = resolved[srcPath];
    if (!targets) continue;
    for (const dstPath of Object.keys(targets)) {
      const v = pathToIdx.get(dstPath);
      if (v === undefined || u === v) continue;
      const a = u < v ? u : v;
      const b = u < v ? v : u;
      const key = `${a}:${b}`;
      if (edgePairSet.has(key)) continue;
      edgePairSet.add(key);
      adj[a].push(b);
      adj[b].push(a);
      nodes[a].deg++;
      nodes[b].deg++;
      const da = nodes[a].drawer;
      const db = nodes[b].drawer;
      if (da !== db) {
        const dKey = da < db ? `${da}:${db}` : `${db}:${da}`;
        drawerPairCounts.set(dKey, (drawerPairCounts.get(dKey) || 0) + 1);
      }
    }
  }

  const drawerLinks = [...drawerPairCounts.entries()]
    .map(([k, cnt]) => {
      const [da, db] = k.split(":").map(Number);
      return [da, db, cnt];
    })
    .sort((a, b) => b[2] - a[2]);

  // Group and sort notes inside each drawer (highest degree first, then title)
  const drawerNotes = Array.from({ length: drawers.length }, () => []);
  for (const n of nodes) drawerNotes[n.drawer].push(n);
  for (let d = 0; d < drawers.length; d++) {
    drawerNotes[d].sort((a, b) => (b.deg - a.deg) || a.title.localeCompare(b.title));
  }

  return {
    totalNotes: nodes.length,
    totalEdges: edgePairSet.size,
    drawers,
    drawerLinks,
    nodes,
    adj,
    drawerNotes,
  };
}

class FreeformDrawerView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.data = null;
    this.drawerState = [];
    this.ui = {
      camX: 40,
      camY: 24,
      zoom: 0.85,
      selectedNote: null,
      hoverNote: null,
      selectedDrawer: null,
      showUtilityDrawers: true,
      showMacroLines: true,
      panning: false,
      panStartX: 0, panStartY: 0, camStartX: 0, camStartY: 0,
      draggingDrawer: null,
      dragStartX: 0, dragStartY: 0, dStartX: 0, dStartY: 0,
    };
    this._didInitialFit = false;
    this._zoomRedrawTimer = null;
    this._resizeObserver = null;
    this._onMouseMove = this.handleMouseMove.bind(this);
    this._onMouseUp = this.handleMouseUp.bind(this);
    this._onKeyDown = this.handleKeyDown.bind(this);
    this._onDocClick = this.handleDocClick.bind(this);
  }

  getViewType() {
    return VIEW_TYPE_FREEFORM;
  }

  getDisplayText() {
    return resolveStrings(this.plugin.settings.language).boardTitle;
  }

  getIcon() {
    return "layout-grid";
  }

  async onOpen() {
    this.t = resolveStrings(this.plugin.settings.language);
    this.buildShell();
    this.reloadVaultData(true);

    window.addEventListener("mousemove", this._onMouseMove);
    window.addEventListener("mouseup", this._onMouseUp);
    window.addEventListener("keydown", this._onKeyDown);
    document.addEventListener("click", this._onDocClick);

    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver(() => {
        if (!this._didInitialFit) this.tryInitialFit();
        else requestAnimationFrame(() => this.drawLines());
      });
      this._resizeObserver.observe(this.viewportEl);
    }
  }

  async onClose() {
    window.removeEventListener("mousemove", this._onMouseMove);
    window.removeEventListener("mouseup", this._onMouseUp);
    window.removeEventListener("keydown", this._onKeyDown);
    document.removeEventListener("click", this._onDocClick);
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    clearTimeout(this._zoomRedrawTimer);
  }

  buildShell() {
    const t = this.t;
    const root = this.contentEl;
    root.empty();
    root.addClass("fdb-root");

    // Top Toolbar
    const header = root.createDiv({ cls: "fdb-header" });
    const brand = header.createDiv({ cls: "fdb-brand" });
    brand.createDiv({ cls: "fdb-logo", text: "FF" });
    const brandTxt = brand.createDiv({ cls: "fdb-trunc" });
    brandTxt.createDiv({ cls: "fdb-brand-title", text: `${t.boardTitle} · ${this.app.vault.getName()}` });
    this.statsEl = brandTxt.createDiv({ cls: "fdb-brand-stats", text: "…" });

    // Global Search
    const searchWrap = header.createDiv({ cls: "fdb-search-wrap" });
    this.searchInput = searchWrap.createEl("input", {
      cls: "fdb-search-input",
      attr: { type: "text", placeholder: t.searchPlaceholder },
    });
    this.clearSearchBtn = searchWrap.createEl("button", { cls: "fdb-search-clear fdb-hidden", text: "✕" });
    this.searchResEl = searchWrap.createDiv({ cls: "fdb-search-results fdb-hidden" });

    this.searchInput.addEventListener("input", () => this.renderSearchResults());
    this.clearSearchBtn.addEventListener("click", () => {
      this.searchInput.value = "";
      this.clearSearchBtn.addClass("fdb-hidden");
      this.searchResEl.addClass("fdb-hidden");
    });

    // Actions
    const actions = header.createDiv({ cls: "fdb-actions" });

    const btnExpand = actions.createEl("button", { cls: "fdb-btn", text: t.expandCore });
    btnExpand.addEventListener("click", () => this.expandCoreDrawers());

    const btnCollapse = actions.createEl("button", { cls: "fdb-btn", text: t.collapseAll });
    btnCollapse.addEventListener("click", () => this.collapseAllDrawers());

    const btnReset = actions.createEl("button", { cls: "fdb-btn", text: t.resetLayout });
    btnReset.addEventListener("click", () => this.resetLayout());

    const btnRefresh = actions.createEl("button", { cls: "fdb-btn", text: t.refresh });
    btnRefresh.addEventListener("click", () => this.reloadVaultData(false));

    const lblUtil = actions.createEl("label", { cls: "fdb-toggle-label" });
    this.togUtilEl = lblUtil.createEl("input", { attr: { type: "checkbox" } });
    this.togUtilEl.checked = this.ui.showUtilityDrawers;
    lblUtil.appendText(t.showUtility);
    this.togUtilEl.addEventListener("change", () => {
      this.ui.showUtilityDrawers = this.togUtilEl.checked;
      this.renderDrawers();
      requestAnimationFrame(() => { this.fitAll(); this.drawLines(); });
    });

    const lblMacro = actions.createEl("label", { cls: "fdb-toggle-label" });
    this.togMacroEl = lblMacro.createEl("input", { attr: { type: "checkbox" } });
    this.togMacroEl.checked = this.ui.showMacroLines;
    lblMacro.appendText(t.macroLines);
    this.togMacroEl.addEventListener("change", () => {
      this.ui.showMacroLines = this.togMacroEl.checked;
      this.drawLines();
    });

    const btn100 = actions.createEl("button", { cls: "fdb-btn", text: t.zoom100 });
    btn100.addEventListener("click", () => this.zoomAroundCenter(1.0));

    const btnFit = actions.createEl("button", { cls: "fdb-btn fdb-btn-primary", text: t.fitAll });
    btnFit.addEventListener("click", () => this.fitAll());

    // Main Split Body
    const body = root.createDiv({ cls: "fdb-body" });

    // Viewport
    this.viewportEl = body.createDiv({ cls: "fdb-viewport" });
    this.cameraEl = this.viewportEl.createDiv({ cls: "fdb-camera" });
    this.worldEl = this.cameraEl.createDiv({ cls: "fdb-world" });
    this.zoomProbeEl = this.worldEl.createDiv({ cls: "fdb-zoom-probe" });

    this.linesSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    this.linesSvg.setAttribute("class", "fdb-lines-svg");
    this.linesSvg.setAttribute("width", "6000");
    this.linesSvg.setAttribute("height", "4500");
    this.linesSvg.setAttribute("viewBox", "0 0 6000 4500");
    this.worldEl.appendChild(this.linesSvg);

    this.drawersLayerEl = this.worldEl.createDiv();

    // Focus Status Pill
    this.focusPillEl = this.viewportEl.createDiv({ cls: "fdb-focus-pill fdb-hidden" });
    this.focusLabelEl = this.focusPillEl.createSpan();
    const clearFocusBtn = this.focusPillEl.createEl("button", { cls: "fdb-link-btn", text: t.clearFocus });
    clearFocusBtn.addEventListener("click", () => this.selectNote(null, false));

    // Bottom Zoom Bar
    const zoomBar = this.viewportEl.createDiv({ cls: "fdb-zoom-bar" });
    const btnOut = zoomBar.createEl("button", { cls: "fdb-zoom-circle", text: "−" });
    btnOut.addEventListener("click", () => this.zoomAroundCenter(this.ui.zoom / 1.15));
    this.zoomLabelEl = zoomBar.createEl("button", { cls: "fdb-zoom-readout", text: "100%" });
    this.zoomLabelEl.addEventListener("click", () => this.zoomAroundCenter(1.0));
    const btnIn = zoomBar.createEl("button", { cls: "fdb-zoom-circle", text: "+" });
    btnIn.addEventListener("click", () => this.zoomAroundCenter(this.ui.zoom * 1.15));
    zoomBar.createSpan({ cls: "fdb-zoom-hint", text: t.zoomHint });

    // Viewport pan + wheel zoom
    this.viewportEl.addEventListener("mousedown", (e) => {
      if (e.target.closest(".fdb-drawer") || e.target.closest(".fdb-zoom-bar") || e.target.closest(".fdb-focus-pill")) return;
      this.ui.panning = true;
      this.viewportEl.addClass("fdb-panning");
      this.ui.panStartX = e.clientX;
      this.ui.panStartY = e.clientY;
      this.ui.camStartX = this.ui.camX;
      this.ui.camStartY = this.ui.camY;
    });

    this.viewportEl.addEventListener("wheel", (e) => {
      if (e.target.closest(".fdb-shelves-wrap")) return;
      e.preventDefault();
      const vr = this.viewportEl.getBoundingClientRect();
      const mx = e.clientX - vr.left;
      const my = e.clientY - vr.top;
      const wx = (mx - this.ui.camX) / this.ui.zoom;
      const wy = (my - this.ui.camY) / this.ui.zoom;
      const factor = e.ctrlKey ? Math.exp(-e.deltaY * 0.01) : (e.deltaY < 0 ? 1.09 : 1 / 1.09);
      this.ui.zoom = Math.max(0.35, Math.min(2.0, this.ui.zoom * factor));
      this.ui.camX = Math.round(mx - wx * this.ui.zoom);
      this.ui.camY = Math.round(my - wy * this.ui.zoom);
      this.applyCamera(true);
    }, { passive: false });

    // Right Slide-Over Inspector
    this.inspectorEl = body.createEl("aside", { cls: "fdb-inspector fdb-hidden" });
    const insHead = this.inspectorEl.createDiv({ cls: "fdb-ins-head" });
    const insHeadLeft = insHead.createDiv({ cls: "fdb-trunc" });
    const badges = insHeadLeft.createDiv({ cls: "fdb-ins-badges" });
    this.insDrawerBadgeEl = badges.createSpan({ cls: "fdb-ins-badge fdb-ins-badge-primary" });
    this.insShelfBadgeEl = badges.createSpan({ cls: "fdb-ins-badge" });
    this.insTitleEl = insHeadLeft.createEl("h2", { cls: "fdb-ins-title" });
    const closeInsBtn = insHead.createEl("button", { cls: "fdb-btn", text: "✕" });
    closeInsBtn.addEventListener("click", () => this.selectNote(null, false));

    const insBody = this.inspectorEl.createDiv({ cls: "fdb-ins-body" });

    const exWrap = insBody.createDiv();
    exWrap.createDiv({ cls: "fdb-ins-label", text: t.excerptLabel });
    this.insExcerptEl = exWrap.createEl("p", { cls: "fdb-ins-excerpt" });

    this.insTagsWrap = insBody.createDiv({ cls: "fdb-hidden" });
    this.insTagsWrap.createDiv({ cls: "fdb-ins-label", text: t.tagsLabel });
    this.insTagsEl = this.insTagsWrap.createDiv({ cls: "fdb-chip-wrap" });

    const pathWrap = insBody.createDiv();
    pathWrap.createDiv({ cls: "fdb-ins-label", text: t.pathLabel });
    this.insPathEl = pathWrap.createDiv({ cls: "fdb-ins-path" });
    const insBtns = pathWrap.createDiv({ cls: "fdb-ins-actions" });
    this.insOpenSplitBtn = insBtns.createEl("button", { cls: "fdb-btn fdb-btn-primary", text: t.openSplit });
    this.insOpenHereBtn = insBtns.createEl("button", { cls: "fdb-btn", text: t.openCurrent });
    this.insOpenLinkedBtn = insBtns.createEl("button", { cls: "fdb-btn", text: t.openLinkedDrawers });

    this.insLinksWrap = insBody.createDiv();
  }

  reloadVaultData(isFirstLoad) {
    this.t = resolveStrings(this.plugin.settings.language);
    this.data = scanVaultData(this.app, this.plugin.settings, this.t);
    const saved = this.plugin.settings.savedPositions || {};

    this.drawerState = this.data.drawers.map((d) => {
      const pos = saved[d.key];
      return {
        key: d.key,
        x: pos && Number.isFinite(pos.x) ? Math.round(pos.x) : (48 + d.col * 408),
        y: pos && Number.isFinite(pos.y) ? Math.round(pos.y) : (44 + d.row * 332),
        open: false,
        openShelves: new Set(),
        filterText: "",
      };
    });

    this.ui.selectedNote = null;
    this.ui.hoverNote = null;
    this.inspectorEl.addClass("fdb-hidden");
    this.focusPillEl.addClass("fdb-hidden");

    this.statsEl.setText(this.t.stats(this.data.totalNotes, this.data.totalEdges, this.data.drawers.length));
    this.renderDrawers();
    if (isFirstLoad) {
      this._didInitialFit = false;
      requestAnimationFrame(() => this.tryInitialFit());
      setTimeout(() => { if (!this._didInitialFit) this.tryInitialFit(); else this.drawLines(); }, 180);
    } else {
      requestAnimationFrame(() => { this.fitAll(); this.drawLines(); });
    }
  }

  tryInitialFit() {
    if (!this.viewportEl) return;
    const vr = this.viewportEl.getBoundingClientRect();
    if (vr.width > 120 && vr.height > 120) {
      this.fitAll();
      this.drawLines();
      this._didInitialFit = true;
    }
  }

  isDrawerShown(dIdx) {
    const d = this.data.drawers[dIdx];
    if (!d) return false;
    if (!this.ui.showUtilityDrawers && d.isUtility) return false;
    return true;
  }

  ensureDefaultShelves(dIdx) {
    const ds = this.drawerState[dIdx];
    if (ds.openShelves.size > 0) return;
    const seen = [];
    for (const n of this.data.drawerNotes[dIdx]) {
      if (!seen.includes(n.shelf)) seen.push(n.shelf);
      if (seen.length >= 2) break;
    }
    for (const s of seen) ds.openShelves.add(s);
  }

  applyCamera(scheduleRedraw = false) {
    const cx = Math.round(this.ui.camX);
    const cy = Math.round(this.ui.camY);
    this.cameraEl.style.left = cx + "px";
    this.cameraEl.style.top = cy + "px";
    this.worldEl.style.zoom = String(Number(this.ui.zoom.toFixed(4)));
    const gridSize = Math.max(12, Math.round(28 * this.ui.zoom));
    this.viewportEl.style.backgroundSize = `${gridSize}px ${gridSize}px`;
    this.viewportEl.style.backgroundPosition = `${((cx % gridSize) + gridSize) % gridSize}px ${((cy % gridSize) + gridSize) % gridSize}px`;
    this.zoomLabelEl.setText(`${Math.round(this.ui.zoom * 100)}%`);
    if (scheduleRedraw) {
      clearTimeout(this._zoomRedrawTimer);
      this._zoomRedrawTimer = setTimeout(() => requestAnimationFrame(() => this.drawLines()), 45);
    }
  }

  zoomAroundCenter(nextZoom) {
    const vr = this.viewportEl.getBoundingClientRect();
    const cx = vr.width / 2;
    const cy = vr.height / 2;
    const wx = (cx - this.ui.camX) / this.ui.zoom;
    const wy = (cy - this.ui.camY) / this.ui.zoom;
    this.ui.zoom = Math.max(0.35, Math.min(2.0, nextZoom));
    this.ui.camX = Math.round(cx - wx * this.ui.zoom);
    this.ui.camY = Math.round(cy - wy * this.ui.zoom);
    this.applyCamera(true);
  }

  getWorldRect(el) {
    const wr = this.zoomProbeEl.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const s = (wr.width > 1 ? wr.width / 100 : this.ui.zoom) || 1;
    return {
      x: (r.left - wr.left) / s,
      y: (r.top - wr.top) / s,
      w: r.width / s,
      h: r.height / s,
      cx: (r.left + r.width / 2 - wr.left) / s,
      cy: (r.top + r.height / 2 - wr.top) / s,
    };
  }

  fitAll() {
    if (!this.data) return;
    const vr = this.viewportEl.getBoundingClientRect();
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    this.data.drawers.forEach((_, dIdx) => {
      if (!this.isDrawerShown(dIdx)) return;
      const el = this.drawersLayerEl.querySelector(`[data-drawer-idx="${dIdx}"]`);
      const ds = this.drawerState[dIdx];
      const r = el ? this.getWorldRect(el) : null;
      const w = (r && r.w > 10) ? r.w : (ds.open ? 416 : 348);
      const h = (r && r.h > 10) ? r.h : 240;
      minX = Math.min(minX, ds.x);
      minY = Math.min(minY, ds.y);
      maxX = Math.max(maxX, ds.x + w);
      maxY = Math.max(maxY, ds.y + h);
    });
    if (!isFinite(minX)) return;
    const bw = maxX - minX + 80;
    const bh = maxY - minY + 110;
    this.ui.zoom = Math.max(0.36, Math.min(1.0, Math.min(vr.width / bw, vr.height / bh)));
    this.ui.camX = Math.round((vr.width - (maxX - minX) * this.ui.zoom) / 2 - minX * this.ui.zoom);
    this.ui.camY = Math.round((vr.height - (maxY - minY) * this.ui.zoom) / 2 - minY * this.ui.zoom);
    this.applyCamera(false);
    requestAnimationFrame(() => this.drawLines());
  }

  renderDrawers() {
    if (!this.data) return;
    this.drawersLayerEl.empty();

    const t = this.t;
    const focusIdx = this.ui.selectedNote !== null ? this.ui.selectedNote : this.ui.hoverNote;
    const focusNeighbors = focusIdx !== null ? new Set(this.data.adj[focusIdx]) : null;
    const linkedByDrawer = new Array(this.data.drawers.length).fill(0);
    if (focusIdx !== null) {
      for (const nb of this.data.adj[focusIdx]) linkedByDrawer[this.data.nodes[nb].drawer]++;
    }

    this.data.drawers.forEach((d, dIdx) => {
      if (!this.isDrawerShown(dIdx)) return;
      const ds = this.drawerState[dIdx];
      const isOpen = ds.open;
      const hasLinked = focusIdx !== null && (this.data.nodes[focusIdx].drawer === dIdx || linkedByDrawer[dIdx] > 0);
      const dimmed = focusIdx !== null && !hasLinked;

      const card = this.drawersLayerEl.createDiv({
        cls: `fdb-drawer ${this.ui.selectedDrawer === dIdx ? "fdb-selected-drawer" : ""}`,
        attr: { "data-drawer-idx": String(dIdx) },
      });
      card.style.left = Math.round(ds.x) + "px";
      card.style.top = Math.round(ds.y) + "px";
      card.style.width = isOpen ? "416px" : "348px";
      card.style.opacity = dimmed ? "0.32" : "1";
      card.style.borderTopColor = d.color;
      card.style.zIndex = isOpen ? (this.ui.selectedDrawer === dIdx ? "15" : "10") : "5";

      // Header (draggable)
      const header = card.createDiv({ cls: "fdb-drawer-header" });
      const titleWrap = header.createDiv({ cls: "fdb-drawer-title-wrap" });
      titleWrap.createSpan({ cls: "fdb-drawer-icon", text: d.icon });
      const titleCol = titleWrap.createDiv({ cls: "fdb-trunc" });
      titleCol.createDiv({ cls: "fdb-drawer-title", text: d.title });
      titleCol.createDiv({
        cls: "fdb-drawer-sub",
        text: `${t.notesCount(d.total)} · ${d.shelvesCount} ${d.shelvesCount === 1 ? "group" : "groups"}`,
      });

      const headBtns = header.createDiv({ cls: "fdb-drawer-head-btns" });
      if (linkedByDrawer[dIdx] > 0 && focusIdx !== null && this.data.nodes[focusIdx].drawer !== dIdx) {
        const badgeBtn = headBtns.createEl("button", {
          cls: "fdb-link-badge",
          text: `🔗 ${linkedByDrawer[dIdx]}`,
        });
        badgeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          ds.open = true;
          for (const nb of this.data.adj[focusIdx]) {
            if (this.data.nodes[nb].drawer === dIdx) ds.openShelves.add(this.data.nodes[nb].shelf);
          }
          this.ui.selectedDrawer = dIdx;
          this.renderDrawers();
          requestAnimationFrame(() => this.drawLines());
        });
      }

      const toggleBtn = headBtns.createEl("button", {
        cls: "fdb-btn",
        text: isOpen ? t.closeDrawer : t.pullOpen,
      });
      toggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        ds.open = !ds.open;
        if (ds.open) this.ensureDefaultShelves(dIdx);
        this.ui.selectedDrawer = dIdx;
        this.renderDrawers();
        requestAnimationFrame(() => this.drawLines());
      });

      header.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) return;
        e.stopPropagation();
        this.ui.draggingDrawer = dIdx;
        this.ui.selectedDrawer = dIdx;
        this.ui.dragStartX = e.clientX;
        this.ui.dragStartY = e.clientY;
        this.ui.dStartX = ds.x;
        this.ui.dStartY = ds.y;
      });

      // Body: Closed preview vs Pulled-open shelves
      if (!isOpen) {
        const body = card.createDiv({ cls: "fdb-drawer-closed-body" });
        if (d.topTags.length) {
          body.createEl("p", {
            cls: "fdb-drawer-desc",
            text: d.topTags.map((tg) => `#${tg}`).join(" · "),
          });
        }

        const chips = body.createDiv({ cls: "fdb-chip-wrap" });
        const topNotes = this.data.drawerNotes[dIdx].slice(0, 7);
        for (const n of topNotes) {
          const isAct = this.ui.selectedNote === n.idx;
          const isLnk = focusNeighbors && focusNeighbors.has(n.idx);
          const pill = chips.createEl("button", {
            cls: `fdb-chip ${isAct ? "fdb-chip-active" : (isLnk ? "fdb-chip-linked" : "")}`,
            attr: { "data-note-idx": String(n.idx) },
          });
          const dot = pill.createSpan({ cls: "fdb-dot" });
          dot.style.background = d.color;
          pill.createSpan({ cls: "fdb-trunc", text: n.title });
          pill.addEventListener("click", (e) => {
            e.stopPropagation();
            this.selectNote(n.idx, false);
          });
          pill.addEventListener("mouseenter", () => {
            if (this.ui.selectedNote === null) {
              this.ui.hoverNote = n.idx;
              this.drawLines();
            }
          });
          pill.addEventListener("mouseleave", () => {
            if (this.ui.selectedNote === null) {
              this.ui.hoverNote = null;
              this.drawLines();
            }
          });
        }
      } else {
        const controls = card.createDiv({ cls: "fdb-drawer-controls" });
        const inSearch = controls.createEl("input", {
          cls: "fdb-inner-search",
          attr: { type: "text", placeholder: t.filterInDrawer(d.title, d.total) },
        });
        inSearch.value = ds.filterText;
        inSearch.addEventListener("mousedown", (e) => e.stopPropagation());

        const shelvesWrap = card.createDiv({ cls: "fdb-shelves-wrap" });
        shelvesWrap.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
        shelvesWrap.addEventListener("scroll", () => requestAnimationFrame(() => this.drawLines()));

        inSearch.addEventListener("input", () => {
          ds.filterText = inSearch.value;
          this.renderDrawerShelves(dIdx, shelvesWrap, focusIdx, focusNeighbors);
          requestAnimationFrame(() => this.drawLines());
        });

        this.renderDrawerShelves(dIdx, shelvesWrap, focusIdx, focusNeighbors);
      }
    });
  }

  renderDrawerShelves(dIdx, container, focusIdx, focusNeighbors) {
    container.empty();
    const ds = this.drawerState[dIdx];
    const q = ds.filterText.trim().toLowerCase();
    let list = this.data.drawerNotes[dIdx];
    if (q) {
      list = list.filter((n) =>
        n.title.toLowerCase().includes(q) ||
        n.shelf.toLowerCase().includes(q) ||
        n.tags.some((tg) => tg.toLowerCase().includes(q))
      );
    }

    const byShelf = new Map();
    for (const n of list) {
      if (!byShelf.has(n.shelf)) byShelf.set(n.shelf, []);
      byShelf.get(n.shelf).push(n);
    }

    if (!byShelf.size) {
      container.createDiv({ cls: "fdb-drawer-sub", text: this.t.noMatches });
      return;
    }

    for (const [shName, notes] of byShelf.entries()) {
      const shOpen = q.length > 0 || ds.openShelves.has(shName) || byShelf.size <= 2;
      const shBox = container.createDiv({ cls: "fdb-shelf" });
      const shHdr = shBox.createEl("button", { cls: "fdb-shelf-hdr" });
      const left = shHdr.createSpan({ cls: "fdb-trunc", text: `${shOpen ? "▾ " : "▸ "}${shName}` });
      left.style.display = "inline-flex";
      left.style.alignItems = "center";
      shHdr.createSpan({ cls: "fdb-mono", text: String(notes.length) });
      shHdr.addEventListener("click", (e) => {
        e.stopPropagation();
        if (ds.openShelves.has(shName)) ds.openShelves.delete(shName);
        else ds.openShelves.add(shName);
        const curFocus = this.ui.selectedNote !== null ? this.ui.selectedNote : this.ui.hoverNote;
        const curNbs = curFocus !== null ? new Set(this.data.adj[curFocus]) : null;
        this.renderDrawerShelves(dIdx, container, curFocus, curNbs);
        requestAnimationFrame(() => this.drawLines());
      });

      if (shOpen) {
        const nList = shBox.createDiv({ cls: "fdb-shelf-list" });
        const limit = ds.openShelves.has("__FULL__" + shName) ? notes.length : 80;
        for (const n of notes.slice(0, limit)) {
          const isAct = this.ui.selectedNote === n.idx;
          const isLnk = focusNeighbors && focusNeighbors.has(n.idx);
          const row = nList.createDiv({
            cls: `fdb-note-row ${isAct ? "fdb-active-note" : (isLnk ? "fdb-linked-note" : "")}`,
            attr: { "data-note-idx": String(n.idx) },
          });
          row.createSpan({ cls: "fdb-trunc", text: `• ${n.title}` });
          if (n.deg > 0) {
            row.createSpan({ cls: "fdb-mono", text: `🔗${n.deg}` });
          }
          row.addEventListener("click", (e) => {
            e.stopPropagation();
            this.selectNote(n.idx, false);
          });
          row.addEventListener("dblclick", (e) => {
            e.stopPropagation();
            this.app.workspace.openLinkText(n.path, "", "split");
          });
          row.addEventListener("mouseenter", () => {
            if (this.ui.selectedNote === null) {
              this.ui.hoverNote = n.idx;
              this.drawLines();
            }
          });
          row.addEventListener("mouseleave", () => {
            if (this.ui.selectedNote === null) {
              this.ui.hoverNote = null;
              this.drawLines();
            }
          });
        }
        if (notes.length > limit) {
          const more = nList.createEl("button", {
            cls: "fdb-link-btn",
            text: this.t.expandMore(notes.length - limit),
          });
          more.style.padding = "4px 0";
          more.addEventListener("click", (e) => {
            e.stopPropagation();
            ds.openShelves.add("__FULL__" + shName);
            this.renderDrawerShelves(dIdx, container, focusIdx, focusNeighbors);
            requestAnimationFrame(() => this.drawLines());
          });
        }
      }
    }
  }

  getNoteAnchor(noteIdx) {
    const noteEl = this.drawersLayerEl.querySelector(`[data-note-idx="${noteIdx}"]`);
    const dIdx = this.data.nodes[noteIdx].drawer;
    const dEl = this.drawersLayerEl.querySelector(`[data-drawer-idx="${dIdx}"]`);
    if (noteEl && noteEl.offsetParent !== null) {
      const r = this.getWorldRect(noteEl);
      if (dEl) {
        const dr = this.getWorldRect(dEl);
        const cy = Math.max(dr.y + 44, Math.min(dr.y + dr.h - 14, r.cy));
        return { x: dr.x, right: dr.x + dr.w, cx: dr.cx, cy, exact: true, drawerRect: dr };
      }
      return { x: r.x, right: r.x + r.w, cx: r.cx, cy: r.cy, exact: true, drawerRect: r };
    }
    if (!dEl) return null;
    const dr = this.getWorldRect(dEl);
    return { x: dr.x, right: dr.x + dr.w, cx: dr.cx, cy: dr.cy, exact: false, drawerRect: dr };
  }

  makeBezierPath(ax, ay, bx, by) {
    const dx = Math.abs(bx - ax);
    const offset = Math.max(60, Math.min(240, dx * 0.45));
    const c1x = ax < bx ? ax + offset : ax - offset;
    const c2x = ax < bx ? bx - offset : bx + offset;
    return `M ${ax.toFixed(1)} ${ay.toFixed(1)} C ${c1x.toFixed(1)} ${ay.toFixed(1)}, ${c2x.toFixed(1)} ${by.toFixed(1)}, ${bx.toFixed(1)} ${by.toFixed(1)}`;
  }

  drawLines() {
    if (!this.data || !this.linesSvg) return;
    while (this.linesSvg.firstChild) this.linesSvg.removeChild(this.linesSvg.firstChild);

    const ns = "http://www.w3.org/2000/svg";
    const focusIdx = this.ui.selectedNote !== null ? this.ui.selectedNote : this.ui.hoverNote;

    // 1. Macro Drawer-to-Drawer Bridges
    if (this.ui.showMacroLines && focusIdx === null) {
      for (const [da, db, cnt] of this.data.drawerLinks) {
        if (!this.isDrawerShown(da) || !this.isDrawerShown(db)) continue;
        if (cnt < 2) continue;
        const elA = this.drawersLayerEl.querySelector(`[data-drawer-idx="${da}"]`);
        const elB = this.drawersLayerEl.querySelector(`[data-drawer-idx="${db}"]`);
        if (!elA || !elB) continue;
        const ra = this.getWorldRect(elA);
        const rb = this.getWorldRect(elB);
        const ax = ra.cx < rb.cx ? ra.x + ra.w : ra.x;
        const bx = ra.cx < rb.cx ? rb.x : rb.x + rb.w;

        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", this.makeBezierPath(ax, ra.cy, bx, rb.cy));
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", this.data.drawers[da].color);
        p.setAttribute("stroke-opacity", cnt >= 20 ? "0.42" : "0.24");
        p.setAttribute("stroke-width", String(Math.min(4.5, 1.2 + Math.log2(cnt + 1) * 0.45)));
        this.linesSvg.appendChild(p);

        if (cnt >= 5) {
          const mx = (ax + bx) / 2;
          const my = (ra.cy + rb.cy) / 2;
          const g = document.createElementNS(ns, "g");
          const rect = document.createElementNS(ns, "rect");
          rect.setAttribute("x", String(mx - 18));
          rect.setAttribute("y", String(my - 9));
          rect.setAttribute("width", "36");
          rect.setAttribute("height", "18");
          rect.setAttribute("rx", "9");
          rect.setAttribute("fill", "var(--background-secondary)");
          rect.setAttribute("stroke", this.data.drawers[da].color);
          rect.setAttribute("stroke-opacity", "0.55");
          rect.setAttribute("stroke-width", "1");

          const txt = document.createElementNS(ns, "text");
          txt.setAttribute("x", String(mx));
          txt.setAttribute("y", String(my + 3.8));
          txt.setAttribute("text-anchor", "middle");
          txt.setAttribute("font-size", "11");
          txt.setAttribute("font-weight", "600");
          txt.setAttribute("fill", "var(--text-normal)");
          txt.textContent = String(cnt);
          g.appendChild(rect);
          g.appendChild(txt);
          this.linesSvg.appendChild(g);
        }
      }
      return;
    }

    // 2. Live Card-to-Card & Bundled Drawer Animated Bezier Cables
    if (focusIdx !== null) {
      const srcA = this.getNoteAnchor(focusIdx);
      if (!srcA) return;
      const srcDrawer = this.data.nodes[focusIdx].drawer;
      const srcColor = this.data.drawers[srcDrawer].color;

      const collapsedBundles = new Map();
      const exactTargets = [];

      for (const nbIdx of this.data.adj[focusIdx]) {
        const nbDrawer = this.data.nodes[nbIdx].drawer;
        if (!this.isDrawerShown(nbDrawer)) continue;
        const dstA = this.getNoteAnchor(nbIdx);
        if (!dstA) continue;
        if (dstA.exact) exactTargets.push({ nbDrawer, dstA });
        else collapsedBundles.set(nbDrawer, (collapsedBundles.get(nbDrawer) || 0) + 1);
      }

      for (const { nbDrawer, dstA } of exactTargets) {
        let bx, dStr;
        if (nbDrawer === srcDrawer) {
          const leftX = srcA.x;
          const bulge = Math.min(110, 42 + Math.abs(dstA.cy - srcA.cy) * 0.25);
          dStr = `M ${leftX} ${srcA.cy} C ${leftX - bulge} ${srcA.cy}, ${leftX - bulge} ${dstA.cy}, ${leftX} ${dstA.cy}`;
          bx = leftX;
        } else {
          const ax = srcA.cx < dstA.cx ? srcA.right : srcA.x;
          bx = srcA.cx < dstA.cx ? dstA.x : dstA.right;
          dStr = this.makeBezierPath(ax, srcA.cy, bx, dstA.cy);
        }
        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", dStr);
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", this.data.drawers[nbDrawer].color);
        p.setAttribute("stroke-opacity", "0.88");
        p.setAttribute("stroke-width", "2.2");
        p.setAttribute("class", "fdb-animated-cable");
        this.linesSvg.appendChild(p);

        const c = document.createElementNS(ns, "circle");
        c.setAttribute("cx", String(bx));
        c.setAttribute("cy", String(dstA.cy));
        c.setAttribute("r", "4");
        c.setAttribute("fill", this.data.drawers[nbDrawer].color);
        this.linesSvg.appendChild(c);
      }

      for (const [nbDrawer, cnt] of collapsedBundles.entries()) {
        const dEl = this.drawersLayerEl.querySelector(`[data-drawer-idx="${nbDrawer}"]`);
        if (!dEl) continue;
        const dr = this.getWorldRect(dEl);
        const ax = srcA.cx < dr.cx ? srcA.right : srcA.x;
        const bx = srcA.cx < dr.cx ? dr.x : dr.x + dr.w;

        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", this.makeBezierPath(ax, srcA.cy, bx, dr.cy));
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", this.data.drawers[nbDrawer].color);
        p.setAttribute("stroke-opacity", "0.75");
        p.setAttribute("stroke-width", String(Math.min(5, 1.8 + cnt * 0.35)));
        p.setAttribute("class", "fdb-animated-cable");
        this.linesSvg.appendChild(p);

        const mx = (ax + bx) / 2;
        const my = (srcA.cy + dr.cy) / 2;
        const g = document.createElementNS(ns, "g");
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", String(mx - 27));
        rect.setAttribute("y", String(my - 11));
        rect.setAttribute("width", "54");
        rect.setAttribute("height", "22");
        rect.setAttribute("rx", "11");
        rect.setAttribute("fill", this.data.drawers[nbDrawer].color);

        const txt = document.createElementNS(ns, "text");
        txt.setAttribute("x", String(mx));
        txt.setAttribute("y", String(my + 4));
        txt.setAttribute("text-anchor", "middle");
        txt.setAttribute("font-size", "11.5");
        txt.setAttribute("font-weight", "600");
        txt.setAttribute("fill", "#ffffff");
        txt.textContent = this.t.plusLinks(cnt);
        g.appendChild(rect);
        g.appendChild(txt);
        this.linesSvg.appendChild(g);
      }

      const sc = document.createElementNS(ns, "circle");
      sc.setAttribute("cx", String(srcA.right));
      sc.setAttribute("cy", String(srcA.cy));
      sc.setAttribute("r", "5");
      sc.setAttribute("fill", srcColor);
      this.linesSvg.appendChild(sc);
    }
  }

  async selectNote(idx, flyTo = true) {
    this.ui.selectedNote = idx;
    this.ui.hoverNote = null;
    if (idx === null) {
      this.inspectorEl.addClass("fdb-hidden");
      this.focusPillEl.addClass("fdb-hidden");
      this.renderDrawers();
      requestAnimationFrame(() => this.drawLines());
      return;
    }

    const n = this.data.nodes[idx];
    const dIdx = n.drawer;
    if (!this.isDrawerShown(dIdx)) {
      this.ui.showUtilityDrawers = true;
      this.togUtilEl.checked = true;
    }
    const ds = this.drawerState[dIdx];
    ds.open = true;
    ds.filterText = "";
    ds.openShelves.add(n.shelf);
    ds.openShelves.add("__FULL__" + n.shelf);
    this.ui.selectedDrawer = dIdx;

    if (flyTo) {
      const vr = this.viewportEl.getBoundingClientRect();
      this.ui.zoom = Math.max(this.ui.zoom, 1.0);
      this.ui.camX = Math.round(vr.width / 2 - (ds.x + 208) * this.ui.zoom);
      this.ui.camY = Math.round(vr.height / 2 - (ds.y + 180) * this.ui.zoom);
      this.applyCamera(true);
    }

    this.focusLabelEl.setText(this.t.focused(n.title, this.data.adj[idx].length));
    this.focusPillEl.removeClass("fdb-hidden");

    this.inspectorEl.removeClass("fdb-hidden");
    const d = this.data.drawers[dIdx];
    this.insDrawerBadgeEl.setText(`${d.icon} ${d.title}`);
    this.insShelfBadgeEl.setText(n.shelf);
    this.insTitleEl.setText(n.title);
    this.insPathEl.setText(n.path);
    this.insExcerptEl.setText(this.t.loadingExcerpt);

    // Async read excerpt safely via vault.cachedRead
    this.app.vault.cachedRead(n.file).then((raw) => {
      if (this.ui.selectedNote !== idx) return;
      const preview = stripMarkdownPreview(raw);
      this.insExcerptEl.setText(preview || this.t.emptyExcerpt);
    }).catch(() => {
      if (this.ui.selectedNote === idx) this.insExcerptEl.setText(this.t.emptyExcerpt);
    });

    // Tags
    this.insTagsEl.empty();
    if (n.tags.length) {
      this.insTagsWrap.removeClass("fdb-hidden");
      for (const tg of n.tags.slice(0, 10)) {
        const chip = this.insTagsEl.createEl("button", { cls: "fdb-chip", text: `#${tg}` });
        chip.addEventListener("click", () => {
          this.searchInput.value = tg;
          this.renderSearchResults();
        });
      }
    } else {
      this.insTagsWrap.addClass("fdb-hidden");
    }

    // Action buttons
    this.insOpenSplitBtn.onclick = () => this.app.workspace.openLinkText(n.path, "", "split");
    this.insOpenHereBtn.onclick = () => this.app.workspace.openLinkText(n.path, "", false);
    this.insOpenLinkedBtn.onclick = () => {
      for (const nb of this.data.adj[idx]) {
        const nd = this.data.nodes[nb].drawer;
        if (!this.isDrawerShown(nd)) continue;
        this.drawerState[nd].open = true;
        this.drawerState[nd].openShelves.add(this.data.nodes[nb].shelf);
      }
      this.renderDrawers();
      requestAnimationFrame(() => this.drawLines());
    };

    // Linked neighbors grouped by destination Drawer
    this.insLinksWrap.empty();
    const nbs = this.data.adj[idx];
    if (!nbs.length) {
      this.insLinksWrap.createDiv({ cls: "fdb-drawer-sub", text: this.t.noDirectLinks });
    } else {
      const byDest = new Map();
      for (const nb of nbs) {
        const nd = this.data.nodes[nb].drawer;
        if (!byDest.has(nd)) byDest.set(nd, []);
        byDest.get(nd).push(this.data.nodes[nb]);
      }
      for (const [nd, list] of [...byDest.entries()].sort((a, b) => b[1].length - a[1].length)) {
        const destD = this.data.drawers[nd];
        const sec = this.insLinksWrap.createDiv();
        sec.style.marginBottom = "12px";
        sec.createDiv({ cls: "fdb-ins-label", text: `${destD.icon} ${destD.title} (${list.length})` });
        const ul = sec.createDiv();
        ul.style.display = "flex";
        ul.style.flexDirection = "column";
        ul.style.gap = "5px";
        for (const nb of list.slice(0, 40)) {
          const btn = ul.createEl("button", { cls: "fdb-ins-link-btn" });
          btn.createSpan({ cls: "fdb-trunc", text: nb.title });
          btn.createSpan({ cls: "fdb-mono", text: "→" });
          btn.addEventListener("click", () => this.selectNote(nb.idx, true));
        }
      }
    }

    this.renderDrawers();
    requestAnimationFrame(() => {
      const el = this.drawersLayerEl.querySelector(`[data-note-idx="${idx}"]`);
      if (el) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
      this.drawLines();
      setTimeout(() => this.drawLines(), 120);
    });
  }

  renderSearchResults() {
    const q = this.searchInput.value.trim().toLowerCase();
    this.clearSearchBtn.toggleClass("fdb-hidden", !q);
    if (!q || !this.data) {
      this.searchResEl.addClass("fdb-hidden");
      return;
    }
    const hits = [];
    for (const n of this.data.nodes) {
      let sc = 0;
      if (n.title.toLowerCase().includes(q)) sc += 10;
      if (n.tags.some((tg) => tg.toLowerCase().includes(q))) sc += 5;
      if (n.path.toLowerCase().includes(q)) sc += 3;
      if (sc > 0) hits.push([sc + Math.min(n.deg * 0.05, 2), n]);
    }
    hits.sort((a, b) => b[0] - a[0]);
    this.searchResEl.empty();
    if (!hits.length) {
      const empty = this.searchResEl.createDiv({ cls: "fdb-drawer-sub", text: this.t.noMatches });
      empty.style.padding = "12px";
    } else {
      for (const [, n] of hits.slice(0, 30)) {
        const d = this.data.drawers[n.drawer];
        const btn = this.searchResEl.createEl("button", { cls: "fdb-search-item" });
        const left = btn.createDiv({ cls: "fdb-trunc" });
        left.createDiv({ cls: "fdb-trunc", text: n.title });
        left.createDiv({ cls: "fdb-drawer-sub", text: `${d.icon} ${d.title} · ${n.shelf}` });
        if (n.deg > 0) btn.createSpan({ cls: "fdb-mono", text: `🔗${n.deg}` });
        btn.addEventListener("click", () => {
          this.searchResEl.addClass("fdb-hidden");
          this.selectNote(n.idx, true);
        });
      }
    }
    this.searchResEl.removeClass("fdb-hidden");
  }

  expandCoreDrawers() {
    if (!this.data) return;
    this.data.drawers.forEach((d, i) => {
      if (!d.isUtility) {
        this.drawerState[i].open = true;
        this.ensureDefaultShelves(i);
        this.drawerState[i].x = 48 + d.col * 468;
        this.drawerState[i].y = 44 + d.row * 640;
      }
    });
    this.renderDrawers();
    requestAnimationFrame(() => { this.fitAll(); this.drawLines(); });
  }

  collapseAllDrawers() {
    if (!this.data) return;
    this.data.drawers.forEach((d, i) => {
      this.drawerState[i].open = false;
      const saved = this.plugin.settings.savedPositions && this.plugin.settings.savedPositions[d.key];
      this.drawerState[i].x = saved && Number.isFinite(saved.x) ? saved.x : (48 + d.col * 408);
      this.drawerState[i].y = saved && Number.isFinite(saved.y) ? saved.y : (44 + d.row * 332);
    });
    this.selectNote(null, false);
    requestAnimationFrame(() => { this.fitAll(); this.drawLines(); });
  }

  async resetLayout() {
    this.plugin.settings.savedPositions = {};
    await this.plugin.saveSettings();
    if (!this.data) return;
    this.data.drawers.forEach((d, i) => {
      this.drawerState[i].open = false;
      this.drawerState[i].x = 48 + d.col * 408;
      this.drawerState[i].y = 44 + d.row * 332;
    });
    this.renderDrawers();
    requestAnimationFrame(() => { this.fitAll(); this.drawLines(); });
    new Notice(this.t.noticeReset);
  }

  handleMouseMove(e) {
    if (this.ui.draggingDrawer !== null) {
      const ds = this.drawerState[this.ui.draggingDrawer];
      ds.x = Math.round(this.ui.dStartX + (e.clientX - this.ui.dragStartX) / this.ui.zoom);
      ds.y = Math.round(this.ui.dStartY + (e.clientY - this.ui.dragStartY) / this.ui.zoom);
      const el = this.drawersLayerEl.querySelector(`[data-drawer-idx="${this.ui.draggingDrawer}"]`);
      if (el) {
        el.style.left = ds.x + "px";
        el.style.top = ds.y + "px";
      }
      this.drawLines();
      return;
    }
    if (this.ui.panning) {
      this.ui.camX = Math.round(this.ui.camStartX + (e.clientX - this.ui.panStartX));
      this.ui.camY = Math.round(this.ui.camStartY + (e.clientY - this.ui.panStartY));
      this.applyCamera(false);
    }
  }

  handleMouseUp() {
    if (this.ui.draggingDrawer !== null) {
      const ds = this.drawerState[this.ui.draggingDrawer];
      if (!this.plugin.settings.savedPositions) this.plugin.settings.savedPositions = {};
      this.plugin.settings.savedPositions[ds.key] = { x: ds.x, y: ds.y };
      this.plugin.saveSettings();
      this.ui.draggingDrawer = null;
    }
    if (this.ui.panning) {
      this.ui.panning = false;
      this.viewportEl.removeClass("fdb-panning");
    }
  }

  handleKeyDown(e) {
    if (this.app.workspace.activeLeaf !== this.leaf) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    if (e.key === "0") { e.preventDefault(); this.zoomAroundCenter(1.0); }
    else if (e.key === "=" || e.key === "+") { e.preventDefault(); this.zoomAroundCenter(this.ui.zoom * 1.15); }
    else if (e.key === "-") { e.preventDefault(); this.zoomAroundCenter(this.ui.zoom / 1.15); }
    else if (e.key === "f" || e.key === "F") { e.preventDefault(); this.fitAll(); }
  }

  handleDocClick(e) {
    if (!e.target.closest(".fdb-search-wrap") && this.searchResEl) {
      this.searchResEl.addClass("fdb-hidden");
    }
  }
}

/* ==========================================================================
   Optional Built-in HTML Viewer View (opens .html/.htm files with live theme sync)
   ========================================================================== */

function collectObsidianThemeVars() {
  const cs = getComputedStyle(document.body);
  const pick = (prop, fallback) => {
    const v = cs.getPropertyValue(prop);
    return (v && v.trim()) ? v.trim() : fallback;
  };
  const isLight = document.body.classList.contains("theme-light");
  return {
    isLight,
    vars: {
      "--background": pick("--background-primary", isLight ? "#f5f5f7" : "#111318"),
      "--card": pick("--background-secondary", isLight ? "#ffffff" : "#1b1e27"),
      "--sidebar": pick("--background-secondary-alt", isLight ? "#f8f9fb" : "#161922"),
      "--border": pick("--background-modifier-border", isLight ? "#dcdfe6" : "#2c3140"),
      "--card-border": pick("--background-modifier-border", isLight ? "#dcdfe6" : "#2c3140"),
      "--foreground": pick("--text-normal", isLight ? "#1d1d1f" : "#f2f3f5"),
      "--muted-foreground": pick("--text-muted", isLight ? "#6e6e73" : "#9ba3b4"),
      "--primary": pick("--interactive-accent", isLight ? "#0071e3" : "#8b5cf6"),
      "--primary-foreground": pick("--text-on-accent", "#ffffff"),
      "--link": pick("--text-accent", isLight ? "#0066cc" : "#60a5fa"),
    },
  };
}

function buildInjectedBridgeHead(theme) {
  const varDecls = Object.entries(theme.vars)
    .map(([k, v]) => `  ${k}: ${v} !important;`)
    .join("\n");
  return (
    `<style id="fdb-html-theme">\n:root {\n${varDecls}\n}\n</style>\n` +
    `<script id="fdb-html-bridge">\n(function(){\n` +
    `  function applyTheme(p){if(!p||!p.vars)return;var r=document.documentElement;r.classList.toggle("light",!!p.isLight);r.classList.toggle("dark",!p.isLight);Object.keys(p.vars).forEach(function(k){r.style.setProperty(k,p.vars[k],"important");});window.dispatchEvent(new Event("themechange"));}\n` +
    `  window.addEventListener("message",function(ev){if(ev.data&&ev.data.type==="fdb-theme-sync")applyTheme(ev.data.payload);});\n` +
    `  document.documentElement.classList.toggle("light",${theme.isLight ? "true" : "false"});\n` +
    `  document.documentElement.classList.toggle("dark",${theme.isLight ? "false" : "true"});\n` +
    `  document.addEventListener("click",function(ev){var a=ev.target&&ev.target.closest?ev.target.closest("a[href]"):null;if(!a)return;var h=a.getAttribute("href")||"";if(h.indexOf("obsidian://open")===0){ev.preventDefault();try{var f=new URL(h).searchParams.get("file");if(f)window.parent.postMessage({type:"fdb-open-note",file:f},"*");}catch(e){}}},true);\n` +
    `})();\n</script>`
  );
}

class FreeformHtmlViewerView extends FileView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.iframeEl = null;
    this.titleEl = null;
    this._onMsg = this.handleMessage.bind(this);
    this._listening = false;
  }

  getViewType() { return VIEW_TYPE_HTML; }
  getDisplayText() { return this.file ? this.file.basename : "HTML Viewer"; }
  getIcon() { return "globe"; }
  canAcceptExtension(ext) { return ext === "html" || ext === "htm"; }

  clear() {
    if (this.iframeEl) this.iframeEl.srcdoc = "";
  }

  ensureDom() {
    const container = this.contentEl || (this.containerEl && this.containerEl.children[1]);
    if (!container) return false;
    if (this.iframeEl && this.iframeEl.isConnected) return true;

    const t = resolveStrings(this.plugin.settings.language);
    container.empty();
    container.addClass("fdb-html-root");

    const bar = container.createDiv({ cls: "fdb-html-toolbar" });
    this.titleEl = bar.createDiv({ cls: "fdb-trunc", text: "HTML Viewer" });
    const acts = bar.createDiv({ cls: "fdb-actions" });

    const reloadBtn = acts.createEl("button", { cls: "fdb-btn", text: t.refresh });
    reloadBtn.addEventListener("click", () => { if (this.file) this.renderHtmlFile(this.file); });

    const extBtn = acts.createEl("button", { cls: "fdb-btn", text: t.openExternal });
    extBtn.addEventListener("click", () => {
      if (!this.file) return;
      this.app.openWithDefaultApp(this.file.path);
    });

    this.iframeEl = container.createEl("iframe", { cls: "fdb-html-iframe" });
    this.iframeEl.setAttr("sandbox", "allow-scripts allow-same-origin allow-forms allow-popups allow-downloads");

    if (!this._listening) {
      window.addEventListener("message", this._onMsg);
      this._listening = true;
    }
    return true;
  }

  async onOpen() {
    await super.onOpen();
    this.ensureDom();
    if (this.file) await this.renderHtmlFile(this.file);
  }

  async onLoadFile(file) {
    await super.onLoadFile(file);
    this.ensureDom();
    await this.renderHtmlFile(file);
  }

  async renderHtmlFile(file) {
    if (!file || !this.ensureDom()) return;
    if (this.titleEl) this.titleEl.setText(`🌐 ${file.path}`);
    const rawHtml = await this.app.vault.cachedRead(file);
    const bridge = buildInjectedBridgeHead(collectObsidianThemeVars());
    const patched = /<\/head>/i.test(rawHtml)
      ? rawHtml.replace(/<\/head>/i, () => bridge + "\n</head>")
      : bridge + "\n" + rawHtml;
    this.iframeEl.srcdoc = patched;
  }

  syncTheme() {
    if (!this.iframeEl || !this.iframeEl.contentWindow) return;
    this.iframeEl.contentWindow.postMessage({ type: "fdb-theme-sync", payload: collectObsidianThemeVars() }, "*");
  }

  async handleMessage(ev) {
    if (!this.iframeEl || ev.source !== this.iframeEl.contentWindow) return;
    if (!ev.data || ev.data.type !== "fdb-open-note" || !ev.data.file) return;
    await this.app.workspace.openLinkText(String(ev.data.file), this.file ? this.file.path : "", "split");
  }

  async onClose() {
    if (this._listening) {
      window.removeEventListener("message", this._onMsg);
      this._listening = false;
    }
    this.iframeEl = null;
    await super.onClose();
  }
}

/* ==========================================================================
   Settings Tab
   ========================================================================== */

class FreeformSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const t = resolveStrings(this.plugin.settings.language);
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: t.settingsHeading });

    new Setting(containerEl)
      .setName(t.setGroupByName)
      .setDesc(t.setGroupByDesc)
      .addDropdown((dd) =>
        dd
          .addOption("folders", t.setGroupFolders)
          .addOption("tags", t.setGroupTags)
          .setValue(this.plugin.settings.groupBy)
          .onChange(async (val) => {
            this.plugin.settings.groupBy = val;
            await this.plugin.saveSettings();
            this.plugin.refreshOpenBoards();
          })
      );

    new Setting(containerEl)
      .setName(t.setMaxDrawersName)
      .setDesc(t.setMaxDrawersDesc)
      .addSlider((sl) =>
        sl
          .setLimits(4, 24, 1)
          .setValue(this.plugin.settings.maxDrawers)
          .setDynamicTooltip()
          .onChange(async (val) => {
            this.plugin.settings.maxDrawers = val;
            await this.plugin.saveSettings();
            this.plugin.refreshOpenBoards();
          })
      );

    new Setting(containerEl)
      .setName(t.setExcludedName)
      .setDesc(t.setExcludedDesc)
      .addText((tx) =>
        tx
          .setValue(this.plugin.settings.excludedFolders)
          .onChange(async (val) => {
            this.plugin.settings.excludedFolders = val;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.setUtilityName)
      .setDesc(t.setUtilityDesc)
      .addText((tx) =>
        tx
          .setValue(this.plugin.settings.utilityKeywords)
          .onChange(async (val) => {
            this.plugin.settings.utilityKeywords = val;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.setLangName)
      .setDesc(t.setLangDesc)
      .addDropdown((dd) =>
        dd
          .addOption("auto", "Auto")
          .addOption("en", "English")
          .addOption("zh", "简体中文")
          .setValue(this.plugin.settings.language)
          .onChange(async (val) => {
            this.plugin.settings.language = val;
            await this.plugin.saveSettings();
            this.display();
            this.plugin.refreshOpenBoards(true);
          })
      );

    new Setting(containerEl)
      .setName(t.setHtmlViewerName)
      .setDesc(t.setHtmlViewerDesc)
      .addToggle((tg) =>
        tg
          .setValue(this.plugin.settings.enableHtmlViewer)
          .onChange(async (val) => {
            this.plugin.settings.enableHtmlViewer = val;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(t.setResetPosName)
      .setDesc(t.setResetPosDesc)
      .addButton((btn) =>
        btn.setButtonText(t.setResetPosBtn).onClick(async () => {
          this.plugin.settings.savedPositions = {};
          await this.plugin.saveSettings();
          this.plugin.refreshOpenBoards();
          new Notice(t.noticeReset);
        })
      );
  }
}

/* ==========================================================================
   Plugin Entrypoint
   ========================================================================== */

class FreeformDrawerBoardPlugin extends Plugin {
  async onload() {
    await this.loadSettings();
    const t = resolveStrings(this.settings.language);

    this.registerView(VIEW_TYPE_FREEFORM, (leaf) => new FreeformDrawerView(leaf, this));

    if (this.settings.enableHtmlViewer) {
      this.registerView(VIEW_TYPE_HTML, (leaf) => new FreeformHtmlViewerView(leaf, this));
      this.registerExtensions(["html", "htm"], VIEW_TYPE_HTML);
      this.registerEvent(
        this.app.workspace.on("css-change", () => {
          for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_HTML)) {
            if (leaf.view && typeof leaf.view.syncTheme === "function") {
              leaf.view.syncTheme();
            }
          }
        })
      );
    }

    this.addRibbonIcon("layout-grid", t.cmdOpenBoard, () => {
      this.activateBoardView();
    });

    this.addCommand({
      id: "open-freeform-drawer-board",
      name: t.cmdOpenBoard,
      callback: () => this.activateBoardView(),
    });

    this.addCommand({
      id: "refresh-freeform-drawer-board",
      name: t.cmdRefreshBoard,
      callback: () => this.refreshOpenBoards(),
    });

    this.addSettingTab(new FreeformSettingTab(this.app, this));
  }

  async activateBoardView() {
    const existing = this.app.workspace.getLeavesOfType(VIEW_TYPE_FREEFORM);
    if (existing.length > 0) {
      this.app.workspace.revealLeaf(existing[0]);
      return;
    }
    const leaf = this.app.workspace.getLeaf("tab");
    await leaf.setViewState({ type: VIEW_TYPE_FREEFORM, active: true });
    this.app.workspace.revealLeaf(leaf);
  }

  refreshOpenBoards(rebuildShell = false) {
    for (const leaf of this.app.workspace.getLeavesOfType(VIEW_TYPE_FREEFORM)) {
      if (leaf.view instanceof FreeformDrawerView) {
        if (rebuildShell) {
          leaf.view.t = resolveStrings(this.settings.language);
          leaf.view.buildShell();
        }
        leaf.view.reloadVaultData(false);
      }
    }
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  onunload() {
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_FREEFORM);
    this.app.workspace.detachLeavesOfType(VIEW_TYPE_HTML);
  }
}

module.exports = FreeformDrawerBoardPlugin;
