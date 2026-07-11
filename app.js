const defaultBodyColor = "#222222";

const presets = {
  appso: {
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
    heading: "plain"
  },
  notebook: {
    accent: "#59636f",
    bodyColor: defaultBodyColor,
    mutedColor: "#858b94",
    softBackground: "#f6f6f4",
    lineColor: "#e3e3de",
    fontSize: 15,
    lineHeight: 1.72,
    paragraphGap: 16,
    justify: true,
    linkMode: "footnote",
    heading: "underline"
  },
  product: {
    accent: "#0d6efd",
    bodyColor: defaultBodyColor,
    mutedColor: "#7c838c",
    softBackground: "#f3f7fb",
    lineColor: "#dfe8f1",
    fontSize: 15,
    lineHeight: 1.68,
    paragraphGap: 16,
    justify: false,
    linkMode: "inline",
    heading: "badge"
  },
  calm: {
    accent: "#9a5b34",
    bodyColor: defaultBodyColor,
    mutedColor: "#8a8178",
    softBackground: "#faf7f2",
    lineColor: "#ebe2d7",
    fontSize: 16,
    lineHeight: 1.8,
    paragraphGap: 20,
    justify: true,
    linkMode: "plain",
    heading: "serifless"
  }
};

const sampleMarkdown = `# 一个不浮夸的公众号排版工具

我们不需要再给每段文字套上夸张色块。

真正能长期使用的公众号样式，应该先解决三件事：**可读、稳定、复制后不崩**。

## 为什么要自己做

很多 Markdown 转公众号工具的问题不是不能用，而是默认样式太用力。标题像海报，引用像广告条，正文反而被挤到后面。

> 好的公众号排版不是抢正文的戏，而是帮读者顺着逻辑往下读。

### 第一版应该保留的功能

- Markdown 实时预览
- APPSO-like 清爽默认样式
- 链接自动转脚注
- 一键复制富文本到公众号后台
- 可调字号、行高、强调色和段落间距

### 我会怎么用它

写完文章后，把 Markdown 粘进左侧，右侧直接看移动端效果。确认节奏没问题，再复制富文本。

如果文章里有链接，比如 [APPSO](https://mp.weixin.qq.com/) 或 [md2wechat](https://www.md2wechat.cn/)，可以自动收到底部，正文更干净。

---

最后只保留一个原则：样式为内容服务。`;

const markdownInput = document.querySelector("#markdownInput");
const preview = document.querySelector("#wechatPreview");
const previewScroller = document.querySelector(".phone-preview");
const copyRoot = document.querySelector("#copyRoot");
const wordCount = document.querySelector("#wordCount");
const copyStatus = document.querySelector("#copyStatus");

const controls = {
  preset: document.querySelector("#presetSelect"),
  accent: document.querySelector("#accentInput"),
  bodyColor: document.querySelector("#bodyColorInput"),
  fontSize: document.querySelector("#fontSizeInput"),
  lineHeight: document.querySelector("#lineHeightInput"),
  paragraphGap: document.querySelector("#paragraphGapInput"),
  linkMode: document.querySelector("#linkModeSelect"),
  justify: document.querySelector("#justifyInput"),
  fontSizeValue: document.querySelector("#fontSizeValue"),
  lineHeightValue: document.querySelector("#lineHeightValue"),
  paragraphGapValue: document.querySelector("#paragraphGapValue")
};

const buttons = {
  sample: document.querySelector("#sampleButton"),
  copyHtml: document.querySelector("#copyHtmlButton"),
  copyRich: document.querySelector("#copyRichButton"),
  reset: document.querySelector("#resetButton")
};

const storageKey = "plain-wechat-md-state";
const styleVersion = "appso-body-222222-2026-07-10";
const oldAppsoAccent = "#1f8a70";
const oldBodyColors = new Set(["#3f3f46", "#3d4047", "#30343b", "#3c3935"]);

let state = loadState();
let lastHtml = "";
let isSyncingScroll = false;

init();

function init() {
  markdownInput.value = state.markdown || sampleMarkdown;
  syncControlsFromState();
  render();
  bindScrollSync();

  markdownInput.addEventListener("input", () => {
    state.markdown = markdownInput.value;
    saveState();
    render();
  });

  Object.entries(controls).forEach(([key, element]) => {
    if (!element || key.endsWith("Value")) return;
    element.addEventListener("input", handleControlChange);
    element.addEventListener("change", handleControlChange);
  });

  buttons.sample.addEventListener("click", () => {
    markdownInput.value = sampleMarkdown;
    state.markdown = sampleMarkdown;
    saveState();
    render();
    setStatus("Sample loaded");
  });

  buttons.reset.addEventListener("click", () => {
    const markdown = state.markdown;
    state = {
      preset: "appso",
      ...presets.appso,
      styleVersion,
      markdown
    };
    syncControlsFromState();
    saveState();
    render();
    setStatus("Style reset");
  });

  buttons.copyHtml.addEventListener("click", copyHtml);
  buttons.copyRich.addEventListener("click", copyRichText);
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return defaultState();
    const preset = saved.preset && presets[saved.preset] ? saved.preset : "appso";
    const migrated = { ...saved, preset };
    if (preset === "appso" && (!saved.styleVersion || String(saved.accent).toLowerCase() === oldAppsoAccent)) {
      migrated.accent = presets.appso.accent;
    }
    if (!saved.styleVersion || oldBodyColors.has(String(saved.bodyColor).toLowerCase())) {
      migrated.bodyColor = defaultBodyColor;
    }
    return { ...presets[preset], ...migrated, preset, styleVersion };
  } catch {
    return defaultState();
  }
}

function saveState() {
  state.styleVersion = styleVersion;
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function defaultState() {
  return { preset: "appso", ...presets.appso, markdown: sampleMarkdown, styleVersion };
}

function syncControlsFromState() {
  controls.preset.value = state.preset;
  controls.accent.value = state.accent;
  controls.bodyColor.value = state.bodyColor;
  controls.fontSize.value = state.fontSize;
  controls.lineHeight.value = state.lineHeight;
  controls.paragraphGap.value = state.paragraphGap;
  controls.linkMode.value = state.linkMode;
  controls.justify.checked = state.justify;
  updateOutputLabels();
  document.documentElement.style.setProperty("--accent", state.accent);
}

function handleControlChange(event) {
  const id = event.target.id;
  if (id === "presetSelect") {
    const markdown = state.markdown;
    const nextPreset = controls.preset.value;
    state = {
      preset: nextPreset,
      ...presets[nextPreset],
      styleVersion,
      markdown
    };
    syncControlsFromState();
  } else {
    state.accent = controls.accent.value;
    state.bodyColor = controls.bodyColor.value;
    state.fontSize = Number(controls.fontSize.value);
    state.lineHeight = Number(controls.lineHeight.value);
    state.paragraphGap = Number(controls.paragraphGap.value);
    state.linkMode = controls.linkMode.value;
    state.justify = controls.justify.checked;
    document.documentElement.style.setProperty("--accent", state.accent);
    updateOutputLabels();
  }
  saveState();
  render();
}

function updateOutputLabels() {
  controls.fontSizeValue.value = `${state.fontSize}px`;
  controls.lineHeightValue.value = String(state.lineHeight);
  controls.paragraphGapValue.value = `${state.paragraphGap}px`;
}

function render() {
  const context = {
    links: [],
    linkMap: new Map()
  };
  lastHtml = buildWechatHtml(markdownInput.value, state, context);
  preview.innerHTML = lastHtml;
  copyRoot.innerHTML = lastHtml;
  const charCount = markdownInput.value.length;
  wordCount.textContent = `${charCount} chars`;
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
    "font-family": "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif",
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

    const paragraph = [trimmed];
    index += 1;
    while (index < lines.length && lines[index].trim() && !startsBlock(lines, index)) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    tokens.push({ type: "paragraph", text: paragraph.join(" ") });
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
    .filter((line, index) => index !== 1)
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
      return `<section style="${styleObject({
        "margin": "30px auto",
        "width": "34px",
        "height": "1px",
        "background": settings.lineColor,
        "line-height": "1px"
      })}"></section>`;
    case "code":
      return renderCode(token, settings);
    case "table":
      return renderTable(token, settings, context);
    default:
      return "";
  }
}

function renderHeading(token, settings, context) {
  const text = renderInline(token.text, settings, context);
  if (token.level <= 1) {
    return `<h1 style="${styleObject({
      "margin": "4px 0 24px",
      "padding": "0",
      "color": "#17191f",
      "font-size": "22px",
      "font-weight": "500",
      "line-height": "1.35",
      "letter-spacing": "0",
      "text-align": "left"
    })}">${text}</h1>`;
  }

  if (token.level === 2) {
    if (settings.heading === "badge") {
      return `<section style="${styleObject({ "margin": "34px 0 16px", "padding": "0" })}"><span style="${styleObject({
        "display": "inline-block",
        "padding": "5px 10px",
        "border-radius": "4px",
        "background": settings.accent,
        "color": "#ffffff",
        "font-size": "17px",
        "font-weight": "500",
        "line-height": "1.4"
      })}">${text}</span></section>`;
    }

    const borderSide = settings.heading === "underline" ? "border-bottom" : "none";
    const headingStyle =
      borderSide === "none"
        ? {
            "margin": "34px 0 16px",
            "padding": "0",
            "color": settings.accent,
            "font-size": "18px",
            "font-weight": "500",
            "line-height": "1.45",
            "text-align": "left"
          }
        : {
            "margin": "34px 0 16px",
            "padding": "0 0 9px",
            "border-bottom": `1px solid ${settings.lineColor}`,
            "color": "#1f2229",
            "font-size": "18px",
            "font-weight": "500",
            "line-height": "1.45",
            "text-align": "left"
          };
    return `<h2 style="${styleObject(headingStyle)}">${text}</h2>`;
  }

  return `<h3 style="${styleObject({
    "margin": "28px 0 12px",
    "padding": "0",
    "color": settings.accent,
    "font-size": "16px",
    "font-weight": "500",
    "line-height": "1.5",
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

function quoteContainerStyle(settings, type) {
  if (type === "warning") {
    return {
      "padding": "14px 15px 6px",
      "border": `1px solid ${settings.lineColor}`,
      "border-radius": "6px",
      "background": settings.softBackground,
      "color": settings.bodyColor
    };
  }

  if (type === "tip" || type === "summary") {
    return {
      "padding": "14px 15px 6px",
      "border": `1px solid ${settings.lineColor}`,
      "border-radius": "6px",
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
    .map(
      (item) => {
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
      }
    )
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
    "border": "1px solid #c8c8c2",
    "border-radius": "3px",
    "background": checked ? settings.accent : "#ffffff",
    "vertical-align": "-2px"
  })}">${checked ? `<span style="${styleObject({ "display": "block", "color": "#ffffff", "font-size": "10px", "line-height": "13px", "text-align": "center" })}">✓</span>` : ""}</span>`;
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
  return `<section style="${styleObject({ "margin": "24px 0", "padding": "0", "text-align": "center" })}"><img src="${escapeAttribute(
    token.src
  )}" alt="${escapeAttribute(token.alt || "")}" style="${styleObject({
    "display": "block",
    "width": "100%",
    "max-width": "100%",
    "height": "auto",
    "margin": "0 auto",
    "border": `1px solid ${settings.lineColor}`,
    "border-radius": "6px"
  })}" />${caption}</section>`;
}

function renderCode(token, settings) {
  const isTree = /[├└│─→]/.test(token.text);
  const isPrompt = /[\u4e00-\u9fa5]/.test(token.text) && !isTree;
  const label = isTree ? "Decision Tree" : isPrompt ? "Prompt" : token.lang ? token.lang : "Code";
  return `<pre style="${styleObject({
    "box-sizing": "border-box",
    "overflow-x": "auto",
    "margin": "20px 0 22px",
    "padding": isPrompt ? "12px 15px 14px" : "14px 15px",
    "border": `1px solid ${settings.lineColor}`,
    "border-radius": "6px",
    "background": settings.softBackground,
    "color": "#24272f",
    "font-size": "13px",
    "line-height": isPrompt ? "1.75" : "1.65",
    "white-space": "pre-wrap",
    "word-break": "break-word",
    "font-family": isPrompt
      ? "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', Helvetica, Arial, sans-serif"
      : "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace"
  })}"><span style="${styleObject({
    "display": "block",
    "margin": "0 0 8px",
    "color": settings.accent,
    "font-size": "12px",
    "font-weight": "700",
    "line-height": "1.3"
  })}">${escapeHtml(label)}</span><code style="${styleObject({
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
        `<th style="${styleObject(tableCellStyle(settings, true))}">${renderInline(cell, settings, context)}</th>`
    )
    .join("");
  const rows = token.rows
    .map(
      (row) =>
        `<tr>${row
          .map(
            (cell) =>
              `<td style="${styleObject(tableCellStyle(settings, false))}">${renderInline(cell, settings, context)}</td>`
          )
          .join("")}</tr>`
    )
    .join("");
  return `<section style="${styleObject({ "overflow-x": "auto", "margin": "24px 0 26px" })}"><table style="${styleObject({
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
  return {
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
        })}">[${index + 1}] ${escapeHtml(item.text)}: <span style="${styleObject({ color: settings.mutedColor })}">${escapeHtml(
          item.url
        )}</span></p>`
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
    codePieces.push(
      `<code style="${styleObject({
        "padding": "2px 5px",
        "border-radius": "4px",
        "background": settings.softBackground,
        "color": settings.accent,
        "font-family": "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace",
        "font-size": "0.92em"
      })}">${code}</code>`
    );
    return key;
  });

  html = html.replace(/\*\*([^*]+)\*\*([：:])/g, (_, value, colon) => strongLabel(`${value}${colon}`, settings));
  html = html.replace(/\*\*([^*]+)\*\*/g, (_, value) => strong(value, settings));
  html = html.replace(/__([^_]+)__/g, (_, value) => strong(value, settings));
  html = html.replace(/\*([^*]+)\*/g, '<em style="font-style: normal; color: #5d636d;">$1</em>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => renderLink(label, url, settings, context));
  html = html.replace(/(^|[\s(（：:])((?:https?:\/\/)[^\s<)）]+)(?=$|[\s)）,.，。])/g, (_, prefix, url) => {
    return `${prefix}${renderLink(url, url, settings, context)}`;
  });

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
    setStatus("HTML copied");
  } catch {
    setStatus("Copy failed");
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
      setStatus("Rich text copied");
      return;
    }
    fallbackCopyNode(copyRoot);
    setStatus("Rich text copied");
  } catch {
    try {
      fallbackCopyNode(copyRoot);
      setStatus("Rich text copied");
    } catch {
      setStatus("Copy failed");
    }
  }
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

function setStatus(message) {
  copyStatus.textContent = message;
  window.clearTimeout(setStatus.timer);
  setStatus.timer = window.setTimeout(() => {
    copyStatus.textContent = "Ready";
  }, 1800);
}
