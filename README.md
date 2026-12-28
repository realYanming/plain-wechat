# 微信简排 · PlainWeChat

一个克制、清爽的 Markdown 转微信公众号富文本排版工作室。

粘贴 Markdown，实时检查移动端阅读效果，再把富文本复制到微信公众号后台。工具完全在浏览器本地运行，不需要登录，不上传文章内容，也没有服务端。

**Live Demo:** https://realyanming.github.io/plain-wechat/

**GitHub:** https://github.com/realYanming/plain-wechat/

## 为什么做它

很多 Markdown 排版工具默认样式太用力：标题像海报、引用像广告条、颜色和装饰比正文更抢眼。

PlainWeChat 只解决三件事：

- **可读**：以 15px 正文、1.75 行高和充足留白为默认阅读节奏。
- **稳定**：输出 100% 微信安全的内联样式，复制到微信公众号后台后保持一致。
- **克制**：冷静的中性工作台与五套差异化排版预设，让样式真正为内容服务。

## 功能

- 三栏 Studio 工作台：左侧 Markdown 编辑、中间移动端预览舞台、右侧样式检查器，支持中英双语切换与浅色/深色工作台模式。
- 编辑区和预览区双向比例滚动联动。
- 一键复制微信公众号可用的富文本（`Copy Rich Text`）或行内 HTML（`Copy HTML`）。
- 五套微信安全预设，可视化卡片一键切换：
  - **Signal Orange**（`#FF4C00`）：默认清爽方案，纯色无装饰标题与均衡阅读节奏。
  - **Swiss Mono**（`#111111`）：纯黑高对比、细底线 H2 与克制单色网格感。
  - **Forest Serif**（`#1F5E4B`）：安全系统衬线标题栈、1.85 舒展行高与暖纸引用块。
  - **Blueprint Tech**（`#1D4ED8`）：工程蓝左竖线 H2、清晰代码块与左对齐教程排版。
  - **Newspaper Ink**（`#B42318`）：专栏上下细线 H2、经典暖灰引文与报刊分隔线。
- 自定义强调色、正文颜色、字号、行高、段落间距与两端对齐开关。
- 脚注（`Footnote`）、行内链接（`Inline`）、纯文本（`Plain`）三种链接模式分段切换。
- 支持标题、强调、引用与提示块、列表、任务列表、图片、代码块、Prompt、Decision Tree、表格和分隔线。
- 自动保存当前文章和样式设置到浏览器本地，兼容旧版本地配置自动迁移。
- 零依赖、零构建步骤，下载即可离线使用。

## 使用方法

### 在线使用

打开 https://realyanming.github.io/plain-wechat/ ，把 Markdown 粘贴到左侧：

1. 在中间的移动端预览框中实时检查手机阅读效果。
2. 在右侧 Style 面板选择预设或微调颜色、字号、行高和链接模式。
3. 点击右上角 `Copy Rich Text`。
4. 粘贴到微信公众号后台，发布前再检查一次图片、表格和链接。

### 本地使用

下载仓库后直接打开 `index.html`，不需要安装依赖。

也可以启动任意静态文件服务器：

```bash
python3 -m http.server 4177
```

然后访问 `http://127.0.0.1:4177/`。

## Markdown 支持

| Markdown | 输出效果 |
| --- | --- |
| `#` | 文章主标题 |
| `##` | 随预设变化的章节标题（纯色 / 底线 / 衬线 / 左竖线 / 上下细线） |
| `###` | 小标题 |
| `**文字**` | 700 字重的正文色强调 |
| `>` | 对应预设的引用块或提示块（`💡` / `⚠️` / `🎯`） |
| `-` / `1.` | 无序列表 / 有序列表 |
| `- [ ]` / `- [x]` | 任务列表 |
| `[文字](URL)` | 脚注、行内链接或纯文本 |
| `![图注](URL)` | 自适应图片和图注 |
| fenced code block | 代码、Prompt 或 Decision Tree |
| Markdown table | 轻量表头的紧凑表格 |
| `---` | 对应预设的轻量分隔线 |

详细规则见 [STYLE_SPEC.md](./STYLE_SPEC.md)。

## 已知边界

- 超宽或文字过长的表格在手机上不适合阅读。建议精简列数，或把复杂表格转成图片后插入文章。
- 微信公众号后台可能再次处理粘贴内容。正式发布前应检查标题、图片、表格和链接。
- 本地图片路径不能直接成为公众号线上图片。请在公众号后台重新上传，或使用可公开访问的图片地址。
- 解析器专注公众号长文常用语法，不支持任意 HTML、复杂嵌套列表和完整 CommonMark 扩展。
- 浏览器隐私模式或清理站点数据会移除自动保存的本地文章。

## 隐私

PlainWeChat 是纯静态网页：

- 文章和样式只保存在当前浏览器的 `localStorage`。
- 不上传文章，不收集账号信息，不使用统计或追踪脚本。
- 仓库中不包含用户文章、访问令牌、API Key 或本地绝对路径。

## 项目结构

```text
plain-wechat/
├── index.html       # Studio 界面结构
├── styles.css       # Studio 样式与响应式布局
├── app.js           # Markdown 解析、5 套预设、预览与复制逻辑
├── STYLE_SPEC.md    # 排版规范与语法映射
├── LICENSE          # MIT License
└── README.md
```

## 部署

项目无需构建，可直接部署到 GitHub Pages、Netlify、Vercel 或任意静态文件服务。

GitHub Pages 设置：

1. 打开仓库的 `Settings` → `Pages`。
2. `Build and deployment` 选择 `Deploy from a branch`。
3. Branch 选择 `main`，目录选择 `/ (root)`。
4. 保存后等待部署完成。

## License

[MIT](./LICENSE)

Created by [@realYanming](https://x.com/realYanming)
