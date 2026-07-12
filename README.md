# 微信简排 · PlainWeChat

一个克制、清爽的 Markdown 转微信公众号富文本工具。

粘贴 Markdown，实时检查移动端阅读效果，再把富文本复制到微信公众号后台。工具完全在浏览器本地运行，不需要登录，不上传文章内容，也没有服务端。

**Live Demo:** https://realyanming.github.io/plain-wechat/

**GitHub:** https://github.com/realYanming/plain-wechat/

**Created by:** [@realYanming](https://x.com/realYanming)

## 为什么做它

很多 Markdown 排版工具默认样式太用力：标题像海报、引用像广告条、颜色和装饰比正文更抢眼。

PlainWeChat 只解决三件事：

- 可读：以 15px 正文、1.75 行高和充足留白为默认阅读节奏。
- 稳定：输出内联样式，复制到微信公众号后台后尽量保持一致。
- 克制：正文灰、弱提示灰和一个强调色，不用装饰堆叠存在感。

## 功能

- Markdown 编辑与移动端实时预览。
- 编辑区和预览区双向滚动联动。
- 一键复制微信公众号可用的富文本。
- 一键复制生成后的 HTML。
- APPSO Clean、Notebook Grey、Product Note、Calm Editorial 四套预设。
- 自定义强调色、正文颜色、字号、行高和段落间距。
- 脚注、行内链接、纯文本三种链接模式。
- 支持标题、强调、引用、列表、任务列表、图片、代码块、提示词、决策树、表格和分隔线。
- 自动保存当前文章和样式设置到浏览器本地。
- 无依赖、无构建步骤，可离线使用。

## 使用方法

### 在线使用

打开 https://realyanming.github.io/plain-wechat/ ，把 Markdown 粘贴到左侧：

1. 在右侧检查手机阅读效果。
2. 在 Style 中调整样式。
3. 点击 `Copy Rich Text`。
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
| `##` | 强调色章节标题 |
| `###` | 强调色小标题 |
| `**文字**` | 700 字重的正文色强调 |
| `>` | 灰底引用或提示块 |
| `-` / `1.` | 无序列表 / 有序列表 |
| `- [ ]` / `- [x]` | 任务列表 |
| `[文字](URL)` | 脚注、行内链接或纯文本 |
| `![图注](URL)` | 自适应图片和图注 |
| fenced code block | 代码、Prompt 或 Decision Tree |
| Markdown table | 灰色表头的紧凑表格 |
| `---` | 轻量分隔线 |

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
├── index.html       # 应用结构
├── styles.css       # 编辑器界面样式
├── app.js           # Markdown 解析、预览和复制逻辑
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

## 设计说明

默认排版参考了 APPSO 公众号的克制阅读风格，但本项目与 APPSO 无隶属或合作关系。目标是复用阅读原则，不是复制其品牌视觉。

## License

[MIT](./LICENSE)
