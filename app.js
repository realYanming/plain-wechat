const defaultBodyColor = "#222222";
const sansFontStack =
  "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const serifFontStack =
  "'Songti SC', 'Noto Serif SC', 'STSong', Georgia, serif";

const presets = {
  signal: {
    id: "signal",
    name: "Signal Orange",
    cue: {
      zh: "无装饰强调色标题 · 清爽节奏",
      en: "Plain accent H2 · Crisp rhythm"
    },
    accent: "#FF4C00",
    bodyColor: defaultBodyColor,
    mutedColor: "#8b9098",
    softBackground: "#f7f8f6",
    lineColor: "#e5e7e2",
    fontSize: 15,
    lineHeight: 1.75,
    paragraphGap: 17,
    justify: true,
    linkMode: "footnote",
    heading: "plain",
    quoteStyle: "card",
    codeStyle: "soft",
    dividerStyle: "short",
    headingFont: sansFontStack,
    inlineCodeStyle: "soft"
  },
  swiss: {
    id: "swiss",
    name: "Swiss Mono",
    cue: {
      zh: "细底线章节标题 · 纯黑单色",
      en: "Bottom-rule H2 · High-contrast mono"
    },
    accent: "#111111",
    bodyColor: defaultBodyColor,
    mutedColor: "#71717a",
    softBackground: "#f4f4f5",
    lineColor: "#e4e4e7",
    fontSize: 15,
    lineHeight: 1.72,
    paragraphGap: 16,
    justify: true,
    linkMode: "footnote",
    heading: "swiss-rule",
    quoteStyle: "mono",
    codeStyle: "mono",
    dividerStyle: "hairline",
    headingFont: sansFontStack,
    inlineCodeStyle: "mono"
  },
  forest: {
    id: "forest",
    name: "Forest Serif",
    cue: {
      zh: "系统衬线标题 · 暖纸引用块",
      en: "Serif headings · Warm paper quote"
    },
    accent: "#1F5E4B",
    bodyColor: defaultBodyColor,
    mutedColor: "#7b807a",
    softBackground: "#f7f5f0",
    lineColor: "#e4dfd4",
    fontSize: 15,
    lineHeight: 1.85,
    paragraphGap: 18,
    justify: true,
    linkMode: "footnote",
    heading: "serif",
    quoteStyle: "paper",
    codeStyle: "paper",
    dividerStyle: "forest",
    headingFont: serifFontStack,
    inlineCodeStyle: "paper"
  },
  blueprint: {
    id: "blueprint",
    name: "Blueprint Tech",
    cue: {
      zh: "工程蓝左竖线 · 左对齐文档",
      en: "Left-bar H2 · Left-aligned docs"
    },
    accent: "#1D4ED8",
    bodyColor: defaultBodyColor,
    mutedColor: "#64748b",
    softBackground: "#f3f6fc",
    lineColor: "#dbe4f3",
    fontSize: 15,
    lineHeight: 1.7,
    paragraphGap: 16,
    justify: false,
    linkMode: "footnote",
    heading: "left-bar",
    quoteStyle: "tech",
    codeStyle: "blueprint",
    dividerStyle: "tech",
    headingFont: sansFontStack,
    inlineCodeStyle: "blueprint"
  },
  newspaper: {
    id: "newspaper",
    name: "Newspaper Ink",
    cue: {
      zh: "报刊上下细线 · 暖灰专栏",
      en: "Editorial rules · Warm column"
    },
    accent: "#B42318",
    bodyColor: defaultBodyColor,
    mutedColor: "#78716c",
    softBackground: "#f8f6f2",
    lineColor: "#e5e0d8",
    fontSize: 15,
    lineHeight: 1.78,
    paragraphGap: 18,
    justify: true,
    linkMode: "footnote",
    heading: "editorial",
    quoteStyle: "editorial",
    codeStyle: "editorial",
    dividerStyle: "double",
    headingFont: sansFontStack,
    inlineCodeStyle: "editorial"
  }
};

const i18n = {
  zh: {
    htmlLang: "zh-CN",
    documentTitle: "微信简排 · PlainWeChat",
    brandSubtitle: "微信简排",
    sample: "示例",
    copyHtml: "复制 HTML",
    copyRich: "复制富文本",
    copied: "已复制",
    langToggleLabel: "EN",
    langToggleAria: "Switch to English",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    editorTitle: "Markdown",
    editorPaneAria: "Markdown 编辑器",
    editorInputAria: "Markdown 输入",
    editorPlaceholder: "粘贴或输入 Markdown 内容...",
    previewTitle: "预览",
    previewPaneAria: "微信移动端预览",
    previewDeviceBadge: "微信 · 390px",
    deviceNavTitle: "公众号预览",
    styleTitle: "样式",
    inspectorPaneAria: "样式面板",
    presetCountBadge: "5 套预设",
    presetsHeading: "预设",
    paletteHeading: "色彩",
    accentLabel: "强调色",
    bodyColorLabel: "正文色",
    typographyHeading: "排版",
    fontSizeLabel: "字号",
    lineHeightLabel: "行高",
    paragraphGapLabel: "段距",
    formatHeading: "格式",
    linkModeLabel: "链接模式",
    linkModeFootnote: "脚注",
    linkModeInline: "行内",
    linkModePlain: "纯文本",
    justifyLabel: "正文两端对齐",
    justifyHint: "让段落左右边缘更整齐",
    modifiedBadge: "已修改",
    inspectorNote: "微信安全行内样式",
    reset: "重置",
    formatCharCount: (n) => `${n} 字`,
    formatLineCount: (n) => `${n} 行`,
    statusReady: "就绪",
    statusSampleLoaded: "已载入示例文章",
    statusReset: "已重置为当前预设默认样式",
    statusSwitchedPreset: (name) => `已切换预设：${name}`,
    statusHtmlCopied: "已复制行内 HTML",
    statusRichCopied: "已复制富文本，可直接粘贴到公众号后台",
    statusCopyFailed: "复制失败，请检查剪贴板权限"
  },
  en: {
    htmlLang: "en",
    documentTitle: "PlainWeChat · Clean Markdown for WeChat",
    brandSubtitle: "Clean Markdown for WeChat",
    sample: "Sample",
    copyHtml: "Copy HTML",
    copyRich: "Copy Rich Text",
    copied: "Copied",
    langToggleLabel: "中文",
    langToggleAria: "切换为中文",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    editorTitle: "Markdown",
    editorPaneAria: "Markdown editor",
    editorInputAria: "Markdown input",
    editorPlaceholder: "Paste or write Markdown here...",
    previewTitle: "Preview",
    previewPaneAria: "WeChat mobile preview",
    previewDeviceBadge: "WeChat · 390px",
    deviceNavTitle: "WeChat Preview",
    styleTitle: "Style",
    inspectorPaneAria: "Style inspector",
    presetCountBadge: "5 Presets",
    presetsHeading: "Preset",
    paletteHeading: "Colors",
    accentLabel: "Accent",
    bodyColorLabel: "Body Color",
    typographyHeading: "Typography",
    fontSizeLabel: "Font Size",
    lineHeightLabel: "Line Height",
    paragraphGapLabel: "Paragraph Gap",
    formatHeading: "Formatting",
    linkModeLabel: "Link Mode",
    linkModeFootnote: "Footnote",
    linkModeInline: "Inline",
    linkModePlain: "Plain Text",
    justifyLabel: "Justify body text",
    justifyHint: "Align paragraph edges cleanly",
    modifiedBadge: "Modified",
    inspectorNote: "WeChat-safe inline CSS",
    reset: "Reset",
    formatCharCount: (n) => `${n} chars`,
    formatLineCount: (n) => `${n} lines`,
    statusReady: "Ready",
    statusSampleLoaded: "Sample loaded",
    statusReset: "Style reset to preset defaults",
    statusSwitchedPreset: (name) => `Switched to ${name}`,
    statusHtmlCopied: "HTML copied to clipboard",
    statusRichCopied: "Rich text copied — paste directly into WeChat editor",
    statusCopyFailed: "Copy failed — please check clipboard permissions"
  }
};

const presetOrder = ["signal", "swiss", "forest", "blueprint", "newspaper"];
const defaultPresetId = "signal";
const validLinkModes = new Set(["footnote", "inline", "plain"]);
const legacyPresetMap = {
  appso: "signal",
  notebook: "swiss",
  product: "blueprint",
  calm: "forest"
};

const sampleMarkdown = `# 一个不浮夸的公众号排版工具

我们不需要再给每段文字套上夸张色块。

真正能长期使用的公众号样式，应该先解决三件事：**可读、稳定、复制后不崩**。

## 为什么要做 PlainWeChat

很多 Markdown 转公众号工具的问题不是不能用，而是默认样式太用力。标题像海报，引用像广告条，正文反而被挤到后面。

> 好的公众号排版不是抢正文的戏，而是帮读者顺着逻辑往下读。

### 五套预设，各自成篇

- **Signal Orange**：高辨识度橙色强调与清爽无装饰标题
- **Swiss Mono**：纯黑对比与细底线章节标题，适合克制长文
- **Forest Serif**：系统衬线标题配暖纸引用块，适合深度阅读
- **Blueprint Tech**：左对齐正文与工程蓝竖条标题，适合技术教程
- **Newspaper Ink**：专栏上下细线与暖灰引文，适合评论和周刊

- [x] Markdown 实时预览与双向滚动联动
- [x] 一键复制微信公众号富文本与行内 HTML
- [ ] 发布前在公众号后台做一次最终检查

### 写作与发布流程

写完文章后，把 Markdown 粘进左侧，中间直接看移动端阅读效果，右侧切换预设或微调字号与行高。

\`\`\`
请将这篇长文拆成 3 个清晰章节，保留核心观点与数据，每段不超过 4 行，适配手机端快速阅读。
\`\`\`

| 语法元素 | 排版原则 | 适用场景 |
| --- | --- | --- |
| 章节标题 | 清晰层级、不过度装饰 | 长文结构导航 |
| 引用与提示 | 轻底色、明确边界 | 观点摘录与提醒 |
| 链接脚注 | 正文留编号、文末收口 | 公众号外链参考 |

如果文章里有外部链接，比如 [PlainWeChat](https://github.com/realYanming/plain-wechat) 或 [Markdown Guide](https://www.markdownguide.org/)，可以自动收到底部，让正文更干净。

---

最后只保留一个原则：样式为内容服务。`;

const markdownInput = document.querySelector("#markdownInput");
const preview = document.querySelector("#wechatPreview");
const previewScroller = document.querySelector(".phone-preview");
const copyRoot = document.querySelector("#copyRoot");
const wordCount = document.querySelector("#wordCount");
const editorLineCount = document.querySelector("#editorLineCount");
const activePresetDot = document.querySelector("#activePresetDot");
const activePresetLabel = document.querySelector("#activePresetLabel");
const copyStatus = document.querySelector("#copyStatus");
const modifiedBadge = document.querySelector("#modifiedBadge");
const inspectorNote = document.querySelector("#inspectorNote");
const presetGrid = document.querySelector("#presetGrid");
const linkModeGroup = document.querySelector("#linkModeGroup");

const uiTextNodes = {
  brandSubtitle: document.querySelector("#brandSubtitle"),
  sampleButtonLabel: document.querySelector("#sampleButtonLabel"),
  copyHtmlLabel: document.querySelector("#copyHtmlLabel"),
  copyRichLabel: document.querySelector("#copyRichLabel"),
  editorPane: document.querySelector("#editorPane"),
  editorPaneTitle: document.querySelector("#editorPaneTitle"),
  previewPane: document.querySelector("#previewPane"),
  previewPaneTitle: document.querySelector("#previewPaneTitle"),
  previewDeviceBadge: document.querySelector("#previewDeviceBadge"),
  deviceNavTitle: document.querySelector("#deviceNavTitle"),
  inspectorPane: document.querySelector("#inspectorPane"),
  stylePaneTitle: document.querySelector("#stylePaneTitle"),
  presetCountBadge: document.querySelector("#presetCountBadge"),
  presetsHeading: document.querySelector("#presetsHeading"),
  paletteHeading: document.querySelector("#paletteHeading"),
  accentLabel: document.querySelector("#accentLabel"),
  bodyColorLabel: document.querySelector("#bodyColorLabel"),
  typographyHeading: document.querySelector("#typographyHeading"),
  fontSizeLabel: document.querySelector("#fontSizeLabel"),
  lineHeightLabel: document.querySelector("#lineHeightLabel"),
  paragraphGapLabel: document.querySelector("#paragraphGapLabel"),
  formatHeading: document.querySelector("#formatHeading"),
  linkModeLabel: document.querySelector("#linkModeLabel"),
  linkModeFootnote: document.querySelector("#linkModeFootnote"),
  linkModeInline: document.querySelector("#linkModeInline"),
  linkModePlain: document.querySelector("#linkModePlain"),
  justifyLabel: document.querySelector("#justifyLabel"),
  justifyHint: document.querySelector("#justifyHint"),
  resetButtonLabel: document.querySelector("#resetButtonLabel")
};

const controls = {
  accent: document.querySelector("#accentInput"),
  bodyColor: document.querySelector("#bodyColorInput"),
  accentHex: document.querySelector("#accentHex"),
  bodyColorHex: document.querySelector("#bodyColorHex"),
  fontSize: document.querySelector("#fontSizeInput"),
  lineHeight: document.querySelector("#lineHeightInput"),
  paragraphGap: document.querySelector("#paragraphGapInput"),
  justify: document.querySelector("#justifyInput"),
  fontSizeValue: document.querySelector("#fontSizeValue"),
  lineHeightValue: document.querySelector("#lineHeightValue"),
  paragraphGapValue: document.querySelector("#paragraphGapValue")
};

const buttons = {
  sample: document.querySelector("#sampleButton"),
  themeToggle: document.querySelector("#themeToggleButton"),
  langToggle: document.querySelector("#langToggleButton"),
  copyHtml: document.querySelector("#copyHtmlButton"),
  copyRich: document.querySelector("#copyRichButton"),
  copyRichLabel: document.querySelector("#copyRichLabel"),
  reset: document.querySelector("#resetButton")
};

const storageKey = "plain-wechat-md-state";
const themeStorageKey = "plain-wechat-theme";
const langStorageKey = "plain-wechat-lang";
const styleVersion = "studio-v2-presets-2026-12-28";
const legacyDefaultAccent = "#1f8a70";
const legacyBodyColors = new Set(["#3f3f46", "#3d4047", "#30343b", "#3c3935"]);

let currentTheme = loadTheme();
let currentLang = loadLanguage();
let state = loadState();
let lastHtml = "";
let isSyncingScroll = false;
let copyRichFlashActive = false;
let currentStatusSpec = { key: "statusReady", tone: "default", arg: null };

init();

function init() {
  applyTheme(currentTheme, false);
  buildPresetCards();
  applyLanguage(currentLang, false);

  markdownInput.value = state.markdown || sampleMarkdown;
  syncControlsFromState();
  render();
  bindScrollSync();

  markdownInput.addEventListener("input", () => {
    state.markdown = markdownInput.value;
    saveState();
    render();
  });

  [
    controls.accent,
    controls.bodyColor,
    controls.fontSize,
    controls.lineHeight,
    controls.paragraphGap,
    controls.justify
  ].forEach((element) => {
    if (!element) return;
    element.addEventListener("input", handleControlChange);
    element.addEventListener("change", handleControlChange);
  });

  bindLinkModeGroup();
  bindLuminousPointer(buttons.copyRich);

  buttons.themeToggle.addEventListener("click", () => {
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
    trackEvent(`event/theme/${nextTheme}`, `Theme: ${nextTheme}`);
  });

  buttons.langToggle.addEventListener("click", () => {
    const nextLang = currentLang === "zh" ? "en" : "zh";
    applyLanguage(nextLang, true);
    trackEvent(`event/lang/${nextLang}`, `Language: ${nextLang}`);
  });

  buttons.sample.addEventListener("click", () => {
    markdownInput.value = sampleMarkdown;
    state.markdown = sampleMarkdown;
    saveState();
    render();
    setStatus("statusSampleLoaded", "success");
    trackEvent("event/load-sample", "Load Sample Article");
  });

  buttons.reset.addEventListener("click", () => {
    const markdown = state.markdown;
    const currentPreset = presets[state.preset] ? state.preset : defaultPresetId;
    state = {
      ...presets[currentPreset],
      preset: currentPreset,
      styleVersion,
      markdown
    };
    syncControlsFromState();
    saveState();
    render();
    setStatus("statusReset", "success");
    trackEvent("event/reset-style", "Reset Style");
  });

  buttons.copyHtml.addEventListener("click", copyHtml);
  buttons.copyRich.addEventListener("click", copyRichText);

  window.addEventListener("storage", (event) => {
    if (event.key === themeStorageKey && (event.newValue === "light" || event.newValue === "dark")) {
      applyTheme(event.newValue, false);
    }
    if (event.key === langStorageKey && (event.newValue === "zh" || event.newValue === "en")) {
      applyLanguage(event.newValue, false);
    }
  });
}

function trackEvent(path, title) {
  try {
    if (typeof window.goatcounter?.count !== "function") return;
    window.goatcounter.count({
      path,
      title: title || path,
      event: true
    });
  } catch {
    // Ignore analytics errors when blocked or offline.
  }
}

function t() {
  return i18n[currentLang] || i18n.zh;
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(themeStorageKey);
    if (saved === "dark" || saved === "light") return saved;
  } catch {
    // Ignore storage access errors.
  }
  return "light";
}

function applyTheme(theme, persist) {
  currentTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", currentTheme);

  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) schemeMeta.content = currentTheme;

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = currentTheme === "dark" ? "#131417" : "#ffffff";

  updateThemeButtonA11y();

  if (persist) {
    try {
      localStorage.setItem(themeStorageKey, currentTheme);
    } catch {
      // Ignore storage access errors.
    }
  }
}

function updateThemeButtonA11y() {
  if (!buttons.themeToggle) return;
  const pack = t();
  const label = currentTheme === "dark" ? pack.themeToLight : pack.themeToDark;
  buttons.themeToggle.setAttribute("aria-label", label);
  buttons.themeToggle.setAttribute("title", label);
  buttons.themeToggle.setAttribute("aria-pressed", currentTheme === "dark" ? "true" : "false");
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem(langStorageKey);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors.
  }
  return "zh";
}

function applyLanguage(lang, persist) {
  currentLang = lang === "en" ? "en" : "zh";
  const pack = t();

  document.documentElement.lang = pack.htmlLang;
  document.title = pack.documentTitle;

  uiTextNodes.brandSubtitle.textContent = pack.brandSubtitle;
  uiTextNodes.sampleButtonLabel.textContent = pack.sample;
  uiTextNodes.copyHtmlLabel.textContent = pack.copyHtml;
  uiTextNodes.copyRichLabel.textContent = copyRichFlashActive ? pack.copied : pack.copyRich;

  buttons.langToggle.textContent = pack.langToggleLabel;
  buttons.langToggle.setAttribute("aria-label", pack.langToggleAria);
  buttons.langToggle.setAttribute("title", pack.langToggleAria);
  updateThemeButtonA11y();

  uiTextNodes.editorPane.setAttribute("aria-label", pack.editorPaneAria);
  uiTextNodes.editorPaneTitle.textContent = pack.editorTitle;
  markdownInput.setAttribute("aria-label", pack.editorInputAria);
  markdownInput.setAttribute("placeholder", pack.editorPlaceholder);

  uiTextNodes.previewPane.setAttribute("aria-label", pack.previewPaneAria);
  uiTextNodes.previewPaneTitle.textContent = pack.previewTitle;
  uiTextNodes.previewDeviceBadge.textContent = pack.previewDeviceBadge;
  uiTextNodes.deviceNavTitle.textContent = pack.deviceNavTitle;

  uiTextNodes.inspectorPane.setAttribute("aria-label", pack.inspectorPaneAria);
  uiTextNodes.stylePaneTitle.textContent = pack.styleTitle;
  uiTextNodes.presetCountBadge.textContent = pack.presetCountBadge;
  uiTextNodes.presetsHeading.textContent = pack.presetsHeading;
  uiTextNodes.paletteHeading.textContent = pack.paletteHeading;
  uiTextNodes.accentLabel.textContent = pack.accentLabel;
  uiTextNodes.bodyColorLabel.textContent = pack.bodyColorLabel;
  controls.accent.setAttribute("aria-label", pack.accentLabel);
  controls.bodyColor.setAttribute("aria-label", pack.bodyColorLabel);

  uiTextNodes.typographyHeading.textContent = pack.typographyHeading;
  uiTextNodes.fontSizeLabel.textContent = pack.fontSizeLabel;
  uiTextNodes.lineHeightLabel.textContent = pack.lineHeightLabel;
  uiTextNodes.paragraphGapLabel.textContent = pack.paragraphGapLabel;

  uiTextNodes.formatHeading.textContent = pack.formatHeading;
  uiTextNodes.linkModeLabel.textContent = pack.linkModeLabel;
  uiTextNodes.linkModeFootnote.textContent = pack.linkModeFootnote;
  uiTextNodes.linkModeInline.textContent = pack.linkModeInline;
  uiTextNodes.linkModePlain.textContent = pack.linkModePlain;
  uiTextNodes.justifyLabel.textContent = pack.justifyLabel;
  uiTextNodes.justifyHint.textContent = pack.justifyHint;

  modifiedBadge.textContent = pack.modifiedBadge;
  inspectorNote.textContent = pack.inspectorNote;
  uiTextNodes.resetButtonLabel.textContent = pack.reset;

  updatePresetCardCues();
  updateCounters();
  renderCurrentStatus();

  if (persist) {
    try {
      localStorage.setItem(langStorageKey, currentLang);
    } catch {
      // Ignore storage access errors.
    }
  }
}

function buildPresetCards() {
  presetGrid.innerHTML = "";
  presetOrder.forEach((id) => {
    const preset = presets[id];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "preset-card";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", "false");
    button.dataset.presetId = id;
    button.style.setProperty("--swatch", preset.accent);

    button.innerHTML = `
      <span class="preset-thumb" data-style="${escapeAttribute(preset.heading)}" aria-hidden="true">
        <span class="preset-thumb-h2"></span>
        <span class="preset-thumb-lines">
          <span class="preset-thumb-line"></span>
          <span class="preset-thumb-line short"></span>
        </span>
      </span>
      <span class="preset-meta">
        <span class="preset-name-row">
          <span class="preset-swatch-dot" aria-hidden="true"></span>
          <span class="preset-name">${escapeHtml(preset.name)}</span>
        </span>
        <span class="preset-cue">${escapeHtml(preset.cue[currentLang] || preset.cue.en)}</span>
      </span>
      <span class="preset-check" aria-hidden="true"></span>
    `;

    button.addEventListener("click", () => selectPreset(id));
    button.addEventListener("keydown", (event) => handlePresetKeyDown(event, id));
    presetGrid.appendChild(button);
  });
}

function updatePresetCardCues() {
  const cards = presetGrid.querySelectorAll(".preset-card");
  cards.forEach((card) => {
    const preset = presets[card.dataset.presetId];
    if (!preset) return;
    const cueNode = card.querySelector(".preset-cue");
    if (cueNode) {
      cueNode.textContent = preset.cue[currentLang] || preset.cue.en;
    }
  });
}

function handlePresetKeyDown(event, currentId) {
  const idx = presetOrder.indexOf(currentId);
  if (idx === -1) return;

  let nextIdx = null;
  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
    nextIdx = (idx + 1) % presetOrder.length;
  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
    nextIdx = (idx - 1 + presetOrder.length) % presetOrder.length;
  } else if (event.key === "Home") {
    nextIdx = 0;
  } else if (event.key === "End") {
    nextIdx = presetOrder.length - 1;
  }

  if (nextIdx === null) return;
  event.preventDefault();
  const nextId = presetOrder[nextIdx];
  selectPreset(nextId);
  const nextBtn = presetGrid.querySelector(`[data-preset-id="${nextId}"]`);
  if (nextBtn) nextBtn.focus();
}

function selectPreset(presetId) {
  const nextPreset = presets[presetId] ? presetId : defaultPresetId;
  const markdown = state.markdown;
  state = {
    ...presets[nextPreset],
    preset: nextPreset,
    styleVersion,
    markdown
  };
  syncControlsFromState();
  saveState();
  render();
  setStatus("statusSwitchedPreset", "default", presets[nextPreset].name);
  trackEvent(`event/preset/${nextPreset}`, `Preset: ${presets[nextPreset].name}`);
}

function bindLinkModeGroup() {
  const buttonsList = Array.from(linkModeGroup.querySelectorAll("[data-link-mode]"));
  buttonsList.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.linkMode;
      if (!validLinkModes.has(mode)) return;
      const changed = state.linkMode !== mode;
      state.linkMode = mode;
      syncLinkModeButtons();
      syncModifiedBadge();
      saveState();
      render();
      if (changed) {
        trackEvent(`event/link-mode/${mode}`, `Link Mode: ${mode}`);
      }
    });

    btn.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextIdx =
        event.key === "ArrowRight"
          ? (idx + 1) % buttonsList.length
          : (idx - 1 + buttonsList.length) % buttonsList.length;
      const target = buttonsList[nextIdx];
      const mode = target.dataset.linkMode;
      const changed = state.linkMode !== mode;
      state.linkMode = mode;
      syncLinkModeButtons();
      syncModifiedBadge();
      saveState();
      render();
      if (changed) {
        trackEvent(`event/link-mode/${mode}`, `Link Mode: ${mode}`);
      }
      target.focus();
    });
  });
}

function bindLuminousPointer(button) {
  if (!button) return;
  button.addEventListener("pointermove", (event) => {
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
    button.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
  });
}

function loadState() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    if (!saved || typeof saved !== "object") return defaultState();

    const rawPreset = typeof saved.preset === "string" ? saved.preset : "";
    const isDirectPreset = Boolean(presets[rawPreset]);
    const mappedLegacyPreset = legacyPresetMap[rawPreset];
    const preset = isDirectPreset
      ? rawPreset
      : mappedLegacyPreset || defaultPresetId;
    const base = presets[preset];
    const markdown = typeof saved.markdown === "string" ? saved.markdown : sampleMarkdown;

    if (mappedLegacyPreset && rawPreset !== "appso") {
      return {
        ...base,
        preset,
        markdown,
        styleVersion
      };
    }

    if (!isDirectPreset && !mappedLegacyPreset) {
      return {
        ...base,
        preset,
        markdown,
        styleVersion
      };
    }

    const next = {
      ...base,
      preset,
      markdown,
      styleVersion
    };

    if (isValidHexColor(saved.accent)) {
      const savedAccent = saved.accent.toLowerCase();
      if (!(rawPreset === "appso" && savedAccent === legacyDefaultAccent)) {
        next.accent = saved.accent;
      }
    }

    if (isValidHexColor(saved.bodyColor)) {
      const savedBody = saved.bodyColor.toLowerCase();
      if (!(rawPreset === "appso" && legacyBodyColors.has(savedBody))) {
        next.bodyColor = saved.bodyColor;
      }
    }

    if (Number.isFinite(Number(saved.fontSize))) {
      next.fontSize = clamp(Number(saved.fontSize), 14, 17);
    }
    if (Number.isFinite(Number(saved.lineHeight))) {
      next.lineHeight = clamp(Math.round(Number(saved.lineHeight) * 20) / 20, 1.55, 1.9);
    }
    if (Number.isFinite(Number(saved.paragraphGap))) {
      next.paragraphGap = clamp(Math.round(Number(saved.paragraphGap)), 12, 24);
    }
    if (validLinkModes.has(saved.linkMode)) {
      next.linkMode = saved.linkMode;
    }
    if (typeof saved.justify === "boolean") {
      next.justify = saved.justify;
    }

    return next;
  } catch {
    return defaultState();
  }
}

function saveState() {
  state.styleVersion = styleVersion;
  try {
    localStorage.setItem(
      storageKey,
      JSON.stringify({
        preset: state.preset,
        accent: state.accent,
        bodyColor: state.bodyColor,
        fontSize: state.fontSize,
        lineHeight: state.lineHeight,
        paragraphGap: state.paragraphGap,
        linkMode: state.linkMode,
        justify: state.justify,
        markdown: state.markdown,
        styleVersion
      })
    );
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

function defaultState() {
  return {
    ...presets[defaultPresetId],
    preset: defaultPresetId,
    markdown: sampleMarkdown,
    styleVersion
  };
}

function isValidHexColor(value) {
  return typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value.trim());
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function syncControlsFromState() {
  controls.accent.value = state.accent;
  controls.bodyColor.value = state.bodyColor;
  controls.accentHex.textContent = state.accent.toUpperCase();
  controls.bodyColorHex.textContent = state.bodyColor.toUpperCase();
  controls.fontSize.value = String(state.fontSize);
  controls.lineHeight.value = String(state.lineHeight);
  controls.paragraphGap.value = String(state.paragraphGap);
  controls.justify.checked = Boolean(state.justify);

  syncPresetCards();
  syncLinkModeButtons();
  updateOutputLabels();
  syncModifiedBadge();

  document.documentElement.style.setProperty("--active-accent", state.accent);
  const presetInfo = presets[state.preset] || presets[defaultPresetId];
  activePresetLabel.textContent = presetInfo.name;
  activePresetDot.style.background = state.accent;
}

function syncPresetCards() {
  const cards = presetGrid.querySelectorAll(".preset-card");
  cards.forEach((card) => {
    const active = card.dataset.presetId === state.preset;
    card.setAttribute("aria-checked", active ? "true" : "false");
    card.tabIndex = active ? 0 : -1;
  });
}

function syncLinkModeButtons() {
  const items = linkModeGroup.querySelectorAll("[data-link-mode]");
  items.forEach((btn) => {
    const active = btn.dataset.linkMode === state.linkMode;
    btn.setAttribute("aria-checked", active ? "true" : "false");
    btn.tabIndex = active ? 0 : -1;
  });
}

function syncSliderProgress(input, displayText) {
  if (!input) return;
  input.style.setProperty("--attr-min", input.min || "0");
  input.style.setProperty("--attr-max", input.max || "100");
  input.style.setProperty("--control-value", input.value);
  input.setAttribute("aria-valuetext", displayText);
}

function syncModifiedBadge() {
  const base = presets[state.preset] || presets[defaultPresetId];
  const modified =
    state.accent.toLowerCase() !== base.accent.toLowerCase() ||
    state.bodyColor.toLowerCase() !== base.bodyColor.toLowerCase() ||
    Number(state.fontSize) !== base.fontSize ||
    Math.abs(Number(state.lineHeight) - base.lineHeight) > 0.001 ||
    Number(state.paragraphGap) !== base.paragraphGap ||
    state.linkMode !== base.linkMode ||
    Boolean(state.justify) !== Boolean(base.justify);

  modifiedBadge.hidden = !modified;
  inspectorNote.hidden = modified;
}

function handleControlChange() {
  state.accent = controls.accent.value;
  state.bodyColor = controls.bodyColor.value;
  state.fontSize = Number(controls.fontSize.value);
  state.lineHeight = Number(controls.lineHeight.value);
  state.paragraphGap = Number(controls.paragraphGap.value);
  state.justify = controls.justify.checked;

  controls.accentHex.textContent = state.accent.toUpperCase();
  controls.bodyColorHex.textContent = state.bodyColor.toUpperCase();
  document.documentElement.style.setProperty("--active-accent", state.accent);
  activePresetDot.style.background = state.accent;

  updateOutputLabels();
  syncModifiedBadge();
  saveState();
  render();
}

function updateOutputLabels() {
  const fontSizeText = `${state.fontSize}px`;
  const lineHeightText = Number(state.lineHeight).toFixed(2).replace(/0$/, "");
  const paragraphGapText = `${state.paragraphGap}px`;

  controls.fontSizeValue.value = fontSizeText;
  controls.lineHeightValue.value = lineHeightText;
  controls.paragraphGapValue.value = paragraphGapText;

  syncSliderProgress(controls.fontSize, fontSizeText);
  syncSliderProgress(controls.lineHeight, lineHeightText);
  syncSliderProgress(controls.paragraphGap, paragraphGapText);
}

function updateCounters() {
  const text = markdownInput.value;
  const charCount = text.length;
  const lineCount = text ? text.split(/\r\n|\r|\n/).length : 0;
  const pack = t();
  wordCount.textContent = pack.formatCharCount(charCount);
  editorLineCount.textContent = pack.formatLineCount(lineCount);
}

function render() {
  const context = {
    links: [],
    linkMap: new Map()
  };
  lastHtml = buildWechatHtml(markdownInput.value, state, context);
  preview.innerHTML = lastHtml;
  copyRoot.innerHTML = lastHtml;

  updateCounters();
  syncScrollPosition(markdownInput, previewScroller);
}

function bindScrollSync() {
  markdownInput.addEventListener("scroll", () => syncScrollPosition(markdownInput, previewScroller));
  previewScroller.addEventListener("scroll", () => syncScrollPosition(previewScroller, markdownInput));
}

function syncScrollPosition(source, target) {
  if (isSyncingScroll || !source || !target) return;

  const sourceMax = source.scrollHeight - source.clientHeight;
  const targetMax = target.scrollHeight - target.clientHeight;
  if (sourceMax <= 0 || targetMax <= 0) return;

  const ratio = source.scrollTop / sourceMax;
  isSyncingScroll = true;
  target.scrollTop = ratio * targetMax;
  window.requestAnimationFrame(() => {
    isSyncingScroll = false;
  });
}

function buildWechatHtml(markdown, settings, context) {
  const tokens = parseMarkdown(markdown);
  const content = tokens.map((token) => renderToken(token, settings, context)).join("");
  const footnotes = renderFootnotes(context.links, settings);
  return `<section style="${styleObject({
    "box-sizing": "border-box",
    "max-width": "100%",
    "margin": "0 auto",
    "padding": "22px 18px 30px",
    "background": "#ffffff",
    "color": settings.bodyColor,
    "font-family": sansFontStack,
    "font-size": `${settings.fontSize}px`,
    "line-height": settings.lineHeight
  })}">${content}${footnotes}</section>`;
}

function parseMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const tokens = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (/^```/.test(trimmed)) {
      const lang = trimmed.replace(/^```/, "").trim();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index].trim())) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      tokens.push({ type: "code", lang, text: code.join("\n") });
      continue;
    }

    if (isTableStart(lines, index)) {
      const tableLines = [];
      while (index < lines.length && /\|/.test(lines[index]) && lines[index].trim()) {
        tableLines.push(lines[index]);
        index += 1;
      }
      tokens.push(parseTable(tableLines));
      continue;
    }

    const imageMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/);
    if (imageMatch) {
      tokens.push({
        type: "image",
        alt: imageMatch[1],
        src: imageMatch[2],
        title: imageMatch[3] || ""
      });
      index += 1;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      tokens.push({
        type: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2]
      });
      index += 1;
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quote = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quote.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      tokens.push({ type: "quote", text: quote.join("\n") });
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (index < lines.length && /^[-*+]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*+]\s+/, ""));
        index += 1;
      }
      tokens.push({ type: "list", ordered: false, items });
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      tokens.push({ type: "list", ordered: true, items });
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      tokens.push({ type: "hr" });
      index += 1;
      continue;
    }

    const paragraphLines = [trimmed];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines, index)) {
      paragraphLines.push(lines[index].trim());
      index += 1;
    }
    tokens.push({ type: "paragraph", text: paragraphLines.join(" ") });
  }

  return tokens;
}

function startsBlock(lines, index) {
  const trimmed = lines[index].trim();
  return (
    /^```/.test(trimmed) ||
    /^(#{1,6})\s+/.test(trimmed) ||
    /^>\s?/.test(trimmed) ||
    /^[-*+]\s+/.test(trimmed) ||
    /^\d+\.\s+/.test(trimmed) ||
    /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/.test(trimmed) ||
    /^(-{3,}|\*{3,}|_{3,})$/.test(trimmed) ||
    isTableStart(lines, index)
  );
}

function isTableStart(lines, index) {
  if (index + 1 >= lines.length) return false;
  const current = lines[index].trim();
  const next = lines[index + 1].trim();
  return splitTableRow(current).length > 1 && isTableSeparator(next);
}

function parseTable(tableLines) {
  const rows = tableLines
    .filter((_, index) => index !== 1)
    .map((line) => splitTableRow(line));
  return {
    type: "table",
    header: rows[0] || [],
    rows: rows.slice(1)
  };
}

function splitTableRow(line) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(line) {
  const cells = splitTableRow(line);
  return cells.length > 1 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function renderToken(token, settings, context) {
  switch (token.type) {
    case "heading":
      return renderHeading(token, settings, context);
    case "paragraph":
      return paragraph(renderInline(token.text, settings, context), settings);
    case "quote":
      return renderQuote(token.text, settings, context);
    case "list":
      return renderList(token, settings, context);
    case "image":
      return renderImage(token, settings);
    case "hr":
      return renderDivider(settings);
    case "code":
      return renderCode(token, settings);
    case "table":
      return renderTable(token, settings, context);
    default:
      return "";
  }
}

function renderDivider(settings) {
  if (settings.dividerStyle === "hairline") {
    return `<section style="${styleObject({
      "margin": "28px 0",
      "width": "100%",
      "height": "1px",
      "background": settings.lineColor,
      "line-height": "1px"
    })}"></section>`;
  }

  if (settings.dividerStyle === "forest") {
    return `<section style="${styleObject({
      "margin": "32px auto",
      "width": "48px",
      "height": "1px",
      "background": "#b9cbc3",
      "line-height": "1px"
    })}"></section>`;
  }

  if (settings.dividerStyle === "tech") {
    return `<section style="${styleObject({
      "margin": "28px auto",
      "width": "36px",
      "height": "2px",
      "background": "#cbd5e1",
      "line-height": "2px"
    })}"></section>`;
  }

  if (settings.dividerStyle === "double") {
    return `<section style="${styleObject({
      "margin": "30px auto",
      "width": "52px",
      "height": "3px",
      "border-top": "1px solid #d6cfc5",
      "border-bottom": "1px solid #d6cfc5",
      "line-height": "1px"
    })}"></section>`;
  }

  return `<section style="${styleObject({
    "margin": "30px auto",
    "width": "34px",
    "height": "1px",
    "background": settings.lineColor,
    "line-height": "1px"
  })}"></section>`;
}

function renderHeading(token, settings, context) {
  const text = renderInline(token.text, settings, context);
  const headingFont = settings.headingFont || sansFontStack;

  if (token.level <= 1) {
    if (settings.heading === "swiss-rule") {
      return `<h1 style="${styleObject({
        "margin": "4px 0 24px",
        "padding": "0",
        "color": "#111111",
        "font-family": headingFont,
        "font-size": "22px",
        "font-weight": "600",
        "line-height": "1.35",
        "letter-spacing": "0.02em",
        "text-align": "left"
      })}">${text}</h1>`;
    }

    if (settings.heading === "serif") {
      return `<h1 style="${styleObject({
        "margin": "4px 0 24px",
        "padding": "0",
        "color": "#162922",
        "font-family": headingFont,
        "font-size": "23px",
        "font-weight": "600",
        "line-height": "1.4",
        "letter-spacing": "0.03em",
        "text-align": "left"
      })}">${text}</h1>`;
    }

    if (settings.heading === "left-bar") {
      return `<h1 style="${styleObject({
        "margin": "4px 0 24px",
        "padding": "0",
        "color": "#0f172a",
        "font-family": headingFont,
        "font-size": "22px",
        "font-weight": "600",
        "line-height": "1.35",
        "letter-spacing": "0",
        "text-align": "left"
      })}">${text}</h1>`;
    }

    if (settings.heading === "editorial") {
      return `<h1 style="${styleObject({
        "margin": "4px 0 24px",
        "padding": "0 0 14px",
        "border-bottom": `1px solid ${settings.lineColor}`,
        "color": "#1c1917",
        "font-family": headingFont,
        "font-size": "23px",
        "font-weight": "600",
        "line-height": "1.38",
        "letter-spacing": "0.01em",
        "text-align": "left"
      })}">${text}</h1>`;
    }

    return `<h1 style="${styleObject({
      "margin": "4px 0 24px",
      "padding": "0",
      "color": "#17191f",
      "font-family": headingFont,
      "font-size": "22px",
      "font-weight": "500",
      "line-height": "1.35",
      "letter-spacing": "0",
      "text-align": "left"
    })}">${text}</h1>`;
  }

  if (token.level === 2) {
    if (settings.heading === "swiss-rule") {
      return `<h2 style="${styleObject({
        "margin": "34px 0 16px",
        "padding": "0 0 8px",
        "border-bottom": `1px solid ${settings.accent}`,
        "color": settings.accent,
        "font-family": headingFont,
        "font-size": "18px",
        "font-weight": "600",
        "line-height": "1.45",
        "letter-spacing": "0.02em",
        "text-align": "left"
      })}">${text}</h2>`;
    }

    if (settings.heading === "serif") {
      return `<h2 style="${styleObject({
        "margin": "36px 0 16px",
        "padding": "0",
        "color": settings.accent,
        "font-family": headingFont,
        "font-size": "19px",
        "font-weight": "600",
        "line-height": "1.45",
        "letter-spacing": "0.02em",
        "text-align": "left"
      })}">${text}</h2>`;
    }

    if (settings.heading === "left-bar") {
      return `<h2 style="${styleObject({
        "margin": "34px 0 16px",
        "padding": "1px 0 1px 11px",
        "border-left": `3px solid ${settings.accent}`,
        "color": "#0f172a",
        "font-family": headingFont,
        "font-size": "18px",
        "font-weight": "600",
        "line-height": "1.4",
        "letter-spacing": "0",
        "text-align": "left"
      })}">${text}</h2>`;
    }

    if (settings.heading === "editorial") {
      return `<h2 style="${styleObject({
        "margin": "34px 0 16px",
        "padding": "8px 0",
        "border-top": `1px solid ${settings.lineColor}`,
        "border-bottom": `1px solid ${settings.lineColor}`,
        "color": settings.accent,
        "font-family": headingFont,
        "font-size": "18px",
        "font-weight": "600",
        "line-height": "1.45",
        "letter-spacing": "0.02em",
        "text-align": "left"
      })}">${text}</h2>`;
    }

    return `<h2 style="${styleObject({
      "margin": "34px 0 16px",
      "padding": "0",
      "color": settings.accent,
      "font-family": headingFont,
      "font-size": "18px",
      "font-weight": "500",
      "line-height": "1.45",
      "text-align": "left"
    })}">${text}</h2>`;
  }

  return `<h3 style="${styleObject({
    "margin": "28px 0 12px",
    "padding": "0",
    "color": settings.accent,
    "font-family": headingFont,
    "font-size": settings.heading === "swiss-rule" ? "15px" : "16px",
    "font-weight": settings.heading === "plain" ? "500" : "600",
    "line-height": "1.5",
    "letter-spacing": settings.heading === "swiss-rule" ? "0.02em" : "0",
    "text-align": "left"
  })}">${text}</h3>`;
}

function paragraph(innerHtml, settings) {
  return `<p style="${styleObject({
    "margin": `0 0 ${settings.paragraphGap}px`,
    "padding": "0",
    "color": settings.bodyColor,
    "font-size": `${settings.fontSize}px`,
    "font-weight": "400",
    "line-height": settings.lineHeight,
    "letter-spacing": "0",
    "text-align": settings.justify ? "justify" : "left",
    "word-break": "break-word"
  })}">${innerHtml}</p>`;
}

function renderQuote(text, settings, context) {
  const quoteType = getQuoteType(text);
  const paragraphs = splitLooseParagraphs(text);
  const lines = paragraphs
    .map((line, index) => {
      const cleaned = index === 0 ? stripQuoteMarker(line, quoteType) : line;
      return paragraph(renderInline(cleaned, settings, context), {
        ...settings,
        paragraphGap: index === paragraphs.length - 1 ? 8 : 11
      });
    })
    .join("");
  const quoteStyle = quoteContainerStyle(settings, quoteType);
  return `<section style="${styleObject({
    "margin": quoteType === "normal" ? "20px 0 22px" : "22px 0 24px",
    ...quoteStyle
  })}">${lines}</section>`;
}

function getQuoteType(text) {
  const firstLine = text
    .split("\n")
    .map((line) => line.trim())
    .find(Boolean);
  if (!firstLine) return "normal";
  if (firstLine.startsWith("⚠️")) return "warning";
  if (firstLine.startsWith("💡")) return "tip";
  if (firstLine.startsWith("🎯")) return "summary";
  return "normal";
}

function stripQuoteMarker(line, type) {
  if (type === "warning") return line.replace(/^⚠️\s*/, "");
  if (type === "tip") return line.replace(/^💡\s*/, "");
  if (type === "summary") return line.replace(/^🎯\s*/, "");
  return line;
}

function quoteContainerStyle(settings) {
  if (settings.quoteStyle === "mono") {
    return {
      "padding": "14px 15px 6px",
      "border": `1px solid ${settings.lineColor}`,
      "border-left": `2px solid ${settings.accent}`,
      "border-radius": "2px",
      "background": settings.softBackground,
      "color": settings.bodyColor
    };
  }

  if (settings.quoteStyle === "paper") {
    return {
      "padding": "15px 16px 7px",
      "border": `1px solid ${settings.lineColor}`,
      "border-radius": "6px",
      "background": settings.softBackground,
      "color": settings.bodyColor
    };
  }

  if (settings.quoteStyle === "tech") {
    return {
      "padding": "14px 15px 6px",
      "border": `1px solid ${settings.lineColor}`,
      "border-left": `3px solid ${settings.accent}`,
      "border-radius": "4px",
      "background": settings.softBackground,
      "color": settings.bodyColor
    };
  }

  if (settings.quoteStyle === "editorial") {
    return {
      "padding": "14px 16px 6px",
      "border-top": "1px solid #d6cfc5",
      "border-bottom": "1px solid #d6cfc5",
      "background": settings.softBackground,
      "color": settings.bodyColor
    };
  }

  return {
    "padding": "14px 15px 6px",
    "border": `1px solid ${settings.lineColor}`,
    "border-radius": "6px",
    "background": settings.softBackground,
    "color": settings.bodyColor
  };
}

function renderList(token, settings, context) {
  const tag = token.ordered ? "ol" : "ul";
  const items = token.items
    .map((item) => {
      const task = item.match(/^\[([ xX])\]\s+(.+)$/);
      const itemHtml = task
        ? `${renderCheckbox(task[1], settings)}${renderInline(task[2], settings, context)}`
        : renderInline(item, settings, context);
      return `<li style="${styleObject({
        "margin": "0 0 8px",
        "padding": "0 0 0 2px",
        "color": settings.bodyColor,
        "font-size": `${settings.fontSize}px`,
        "line-height": settings.lineHeight
      })}">${itemHtml}</li>`;
    })
    .join("");
  return `<${tag} style="${styleObject({
    "margin": `0 0 ${settings.paragraphGap + 4}px`,
    "padding": token.ordered ? "0 0 0 22px" : "0 0 0 20px",
    "color": settings.bodyColor
  })}">${items}</${tag}>`;
}

function renderCheckbox(mark, settings) {
  const checked = mark.trim().toLowerCase() === "x";
  return `<span style="${styleObject({
    "display": "inline-block",
    "width": "13px",
    "height": "13px",
    "margin": "0 6px 0 0",
    "border": checked ? `1px solid ${settings.accent}` : "1px solid #c8c8c2",
    "border-radius": settings.codeStyle === "mono" ? "2px" : "3px",
    "background": checked ? settings.accent : "#ffffff",
    "vertical-align": "-2px"
  })}">${
    checked
      ? `<span style="${styleObject({
          "display": "block",
          "color": "#ffffff",
          "font-size": "10px",
          "line-height": "13px",
          "text-align": "center"
        })}">✓</span>`
      : ""
  }</span>`;
}

function renderImage(token, settings) {
  const alt = escapeHtml(token.alt || token.title || "");
  const caption = alt
    ? `<span style="${styleObject({
        "display": "block",
        "margin": "8px auto 0",
        "color": settings.mutedColor,
        "font-size": "12px",
        "line-height": "1.5",
        "text-align": "center"
      })}">${alt}</span>`
    : "";
  return `<section style="${styleObject({
    "margin": "24px 0",
    "padding": "0",
    "text-align": "center"
  })}"><img src="${escapeAttribute(token.src)}" alt="${escapeAttribute(
    token.alt || ""
  )}" style="${styleObject({
    "display": "block",
    "width": "100%",
    "max-width": "100%",
    "height": "auto",
    "margin": "0 auto",
    "border": `1px solid ${settings.lineColor}`,
    "border-radius": settings.codeStyle === "mono" ? "2px" : "6px"
  })}" />${caption}</section>`;
}

function renderCode(token, settings) {
  const isTree = /[├└│─→]/.test(token.text);
  const isPrompt = /[\u4e00-\u9fa5]/.test(token.text) && !isTree;
  const label = isTree ? "Decision Tree" : isPrompt ? "Prompt" : token.lang ? token.lang : "Code";

  const isBlueprint = settings.codeStyle === "blueprint";
  const isMono = settings.codeStyle === "mono";

  const preStyle = {
    "box-sizing": "border-box",
    "overflow-x": "auto",
    "margin": "20px 0 22px",
    "padding": isPrompt ? "12px 15px 14px" : "14px 15px",
    "border": isBlueprint ? "1px solid #cbd5e1" : `1px solid ${settings.lineColor}`,
    "border-top": isBlueprint ? `2px solid ${settings.accent}` : undefined,
    "border-radius": isMono ? "2px" : settings.codeStyle === "editorial" ? "4px" : "6px",
    "background": isBlueprint ? "#f8fafc" : settings.softBackground,
    "color": isBlueprint ? "#0f172a" : "#24272f",
    "font-size": "13px",
    "line-height": isPrompt ? "1.75" : "1.65",
    "white-space": "pre-wrap",
    "word-break": "break-word",
    "font-family": isPrompt
      ? sansFontStack
      : "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace"
  };

  const labelStyle = {
    "display": "block",
    "margin": "0 0 8px",
    "padding": isBlueprint ? "0 0 6px" : "0",
    "border-bottom": isBlueprint ? "1px solid #e2e8f0" : undefined,
    "color": settings.accent,
    "font-size": "12px",
    "font-weight": "700",
    "letter-spacing": isBlueprint || isMono ? "0.04em" : "0",
    "line-height": "1.3"
  };

  return `<pre style="${styleObject(preStyle)}"><span style="${styleObject(
    labelStyle
  )}">${escapeHtml(label)}</span><code style="${styleObject({
    "font-family": "inherit",
    "font-size": "inherit",
    "line-height": "inherit"
  })}">${escapeHtml(token.text)}</code></pre>`;
}

function splitLooseParagraphs(text) {
  const paragraphs = [];
  let current = [];

  text.split("\n").forEach((line) => {
    if (!line.trim()) {
      if (current.length) {
        paragraphs.push(current.join(" "));
        current = [];
      }
      return;
    }
    current.push(line.trim());
  });

  if (current.length) {
    paragraphs.push(current.join(" "));
  }

  return paragraphs.length ? paragraphs : [text.trim()];
}

function renderTable(token, settings, context) {
  const header = token.header
    .map(
      (cell) =>
        `<th style="${styleObject(tableCellStyle(settings, true))}">${renderInline(
          cell,
          settings,
          context
        )}</th>`
    )
    .join("");
  const rows = token.rows
    .map(
      (row) =>
        `<tr>${row
          .map(
            (cell) =>
              `<td style="${styleObject(tableCellStyle(settings, false))}">${renderInline(
                cell,
                settings,
                context
              )}</td>`
          )
          .join("")}</tr>`
    )
    .join("");
  return `<section style="${styleObject({
    "overflow-x": "auto",
    "margin": "24px 0 26px"
  })}"><table style="${styleObject({
    "width": "100%",
    "border-collapse": "collapse",
    "border": `1px solid ${settings.lineColor}`,
    "font-size": "13px",
    "line-height": "1.55",
    "color": settings.bodyColor,
    "table-layout": "auto"
  })}"><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></section>`;
}

function tableCellStyle(settings, isHeader) {
  const isMono = settings.codeStyle === "mono";
  return {
    "border-top": isHeader && isMono ? `1.5px solid ${settings.accent}` : undefined,
    "border-bottom": `1px solid ${settings.lineColor}`,
    "padding": "10px 9px",
    "background": isHeader ? settings.softBackground : "#ffffff",
    "color": settings.bodyColor,
    "font-weight": isHeader ? "700" : "400",
    "text-align": "left",
    "vertical-align": "top"
  };
}

function renderFootnotes(links, settings) {
  if (settings.linkMode !== "footnote" || links.length === 0) return "";
  const rows = links
    .map(
      (item, index) =>
        `<p style="${styleObject({
          "margin": "0 0 8px",
          "padding": "0",
          "color": settings.mutedColor,
          "font-size": "12px",
          "line-height": "1.55",
          "word-break": "break-all"
        })}">[${index + 1}] ${escapeHtml(item.text)}: <span style="${styleObject({
          color: settings.mutedColor
        })}">${escapeHtml(item.url)}</span></p>`
    )
    .join("");
  return `<section style="${styleObject({
    "margin": "30px 0 0",
    "padding": "14px 0 0",
    "border-top": `1px solid ${settings.lineColor}`
  })}"><p style="${styleObject({
    "margin": "0 0 10px",
    "color": settings.mutedColor,
    "font-size": "13px",
    "font-weight": "700",
    "line-height": "1.4"
  })}">References</p>${rows}</section>`;
}

function renderInline(text, settings, context) {
  const codePieces = [];
  let html = escapeHtml(text).replace(/`([^`]+)`/g, (_, code) => {
    const key = `@@CODE_${codePieces.length}@@`;
    const isBlueprint = settings.inlineCodeStyle === "blueprint";
    const isMono = settings.inlineCodeStyle === "mono";
    codePieces.push(
      `<code style="${styleObject({
        "padding": "2px 5px",
        "border": isBlueprint ? "1px solid #dbeafe" : undefined,
        "border-radius": isMono ? "2px" : "4px",
        "background": isBlueprint ? "#eff6ff" : settings.softBackground,
        "color": settings.accent,
        "font-family": "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
        "font-size": "0.92em"
      })}">${code}</code>`
    );
    return key;
  });

  html = html.replace(/\*\*([^*]+)\*\*([：:])/g, (_, value, colon) =>
    strongLabel(`${value}${colon}`, settings)
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, (_, value) => strong(value, settings));
  html = html.replace(/__([^_]+)__/g, (_, value) => strong(value, settings));
  html = html.replace(/\*([^*]+)\*/g, '<em style="font-style: normal; color: #5d636d;">$1</em>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) =>
    renderLink(label, url, settings, context)
  );
  html = html.replace(
    /(^|[\s(（：:])((?:https?:\/\/)[^\s<)）]+)(?=$|[\s)）,.，。])/g,
    (_, prefix, url) => {
      return `${prefix}${renderLink(url, url, settings, context)}`;
    }
  );

  codePieces.forEach((piece, index) => {
    html = html.replace(`@@CODE_${index}@@`, piece);
  });

  return html;
}

function strongLabel(value, settings) {
  return `<strong style="${styleObject({
    "color": settings.bodyColor,
    "font-weight": "700"
  })}">${value}</strong>`;
}

function strong(value, settings) {
  return `<strong style="${styleObject({
    "color": settings.bodyColor,
    "font-weight": "700"
  })}">${value}</strong>`;
}

function renderLink(label, url, settings, context) {
  const cleanUrl = decodeHtml(url).trim();
  if (settings.linkMode === "plain") {
    return `<span style="${styleObject({ color: settings.bodyColor })}">${label}</span>`;
  }

  if (settings.linkMode === "inline") {
    return `<a href="${escapeAttribute(cleanUrl)}" style="${styleObject({
      "color": settings.accent,
      "text-decoration": "none",
      "border-bottom": `1px solid ${settings.accent}`
    })}">${label}</a>`;
  }

  const key = `${label}|${cleanUrl}`;
  if (!context.linkMap.has(key)) {
    context.links.push({ text: decodeHtml(label), url: cleanUrl });
    context.linkMap.set(key, context.links.length);
  }
  const index = context.linkMap.get(key);
  return `${label}<sup style="${styleObject({
    "margin-left": "2px",
    "color": settings.accent,
    "font-size": "10px",
    "line-height": "1"
  })}">[${index}]</sup>`;
}

function styleObject(styles) {
  return Object.entries(styles)
    .filter(([, value]) => value !== undefined && value !== null && value !== "")
    .map(([key, value]) => `${key}:${value}`)
    .join(";");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}

function decodeHtml(value) {
  const textarea = document.createElement("textarea");
  textarea.innerHTML = value;
  return textarea.value;
}

async function copyHtml() {
  try {
    await writePlainText(lastHtml);
    setStatus("statusHtmlCopied", "success");
    trackEvent("event/copy-html", "Copy Inline HTML");
  } catch {
    setStatus("statusCopyFailed", "error");
  }
}

async function copyRichText() {
  const html = lastHtml;
  try {
    if (window.ClipboardItem && navigator.clipboard && window.isSecureContext) {
      const htmlBlob = new Blob([html], { type: "text/html" });
      const textBlob = new Blob([preview.innerText], { type: "text/plain" });
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/html": htmlBlob,
          "text/plain": textBlob
        })
      ]);
      flashCopyRichSuccess();
      setStatus("statusRichCopied", "success");
      trackEvent("event/copy-wechat", "Copy WeChat Rich Text");
      return;
    }
    fallbackCopyNode(copyRoot);
    flashCopyRichSuccess();
    setStatus("statusRichCopied", "success");
    trackEvent("event/copy-wechat", "Copy WeChat Rich Text");
  } catch {
    try {
      fallbackCopyNode(copyRoot);
      flashCopyRichSuccess();
      setStatus("statusRichCopied", "success");
      trackEvent("event/copy-wechat", "Copy WeChat Rich Text");
    } catch {
      setStatus("statusCopyFailed", "error");
    }
  }
}

function flashCopyRichSuccess() {
  if (!buttons.copyRichLabel) return;
  copyRichFlashActive = true;
  buttons.copyRichLabel.textContent = t().copied;
  window.clearTimeout(flashCopyRichSuccess.timer);
  flashCopyRichSuccess.timer = window.setTimeout(() => {
    copyRichFlashActive = false;
    buttons.copyRichLabel.textContent = t().copyRich;
  }, 1500);
}

async function writePlainText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function fallbackCopyNode(node) {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(node);
  selection.removeAllRanges();
  selection.addRange(range);
  document.execCommand("copy");
  selection.removeAllRanges();
}

function setStatus(key, tone = "default", arg = null) {
  currentStatusSpec = { key, tone, arg };
  renderCurrentStatus();
  window.clearTimeout(setStatus.timer);
  if (key !== "statusReady") {
    setStatus.timer = window.setTimeout(() => {
      currentStatusSpec = { key: "statusReady", tone: "default", arg: null };
      renderCurrentStatus();
    }, 2200);
  }
}

function renderCurrentStatus() {
  const pack = t();
  const entry = pack[currentStatusSpec.key];
  const message = typeof entry === "function" ? entry(currentStatusSpec.arg) : entry || pack.statusReady;
  copyStatus.textContent = message;
  copyStatus.dataset.tone = currentStatusSpec.tone || "default";
}
