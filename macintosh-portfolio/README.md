# Macintosh Portfolio

[中文](#中文) · [English](#english)

## 中文

复古 Macintosh 风格的交互作品集。点击彩色软盘插入电脑，在 CRT 中查看作品介绍和真实项目网页。使用 HTML、ES modules、Three.js、html2canvas 和 PDF.js；无需框架、构建步骤或运行时 CDN。

![Preview](docs/preview.png)

## 快速开始

从本目录启动 HTTP 服务（需要 Python 3）：

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [http://localhost:4173/](http://localhost:4173/)。安装了 Node.js 的环境也可以使用 `npm run dev`，它调用同一个 Python 命令。不需要 `npm install`。

**不要直接打开 `file://.../index.html`。** 模型、ES modules、配置和 PDF 预览需要 HTTP(S)。浏览器需要支持 WebGL、ES modules、Web Workers 和原生 dialog；无法显示 3D 时请检查硬件加速。

## 一个配置文件完成个性化

编辑 [config.json](config.json)。[config.example.json](config.example.json) 提供通用姓名、邮箱和社交链接示例；若要使用它，请先备份自己的配置，再将其复制为 `config.json`。

配置加载时会进行校验，错误信息显示在页面底部操作区。JSON 必须使用双引号，不支持注释和尾随逗号。配置、PDF 和图片都是公开静态资源，**不要放入密码、API Key 或其他秘密**。

| 字段 | 作用 |
| --- | --- |
| `profile.name` / `profile.title` | 页头姓名和职业；默认浏览器标题也由此生成 |
| `profile.email` | 邮箱，不含 `mailto:`；其他链接可用 `$email` 引用 |
| `site.language` | HTML 文档语言，例如 `en`、`zh-CN`；不会自动翻译作品文案 |
| `site.pageTitle` / `site.description` | 浏览器标题和描述；留空时自动生成 |
| `socials` | 右上角链接，最多 5 个；支持 `github`、`linkedin`、`email` 图标 |
| `navigation` | 默认 `[]`；仅添加真实存在的页面，最多 6 项 |
| `footer.text` | 完整版权文案；非空时优先使用，不会随姓名自动变化 |
| `footer.note` | `footer.text` 为空时，追加到自动生成的版权文字后 |
| `projects` | 1-8 个作品，对应软盘数量与顺序 |
| `screen` | 全局项目介绍字号、按钮文字和默认配图 |
| `resume` | 简历图标、中英文 PDF、默认语言和下载名称 |

`profile.initials` 是兼容旧配置的保留字段，介绍页不再显示 AM / 姓名缩写。

### 基本资料与社交链接

以下是配置片段，替换对应字段即可：

```json
"profile": {
  "name": "Your Name",
  "title": "Designer & Developer",
  "email": "hello@example.com"
},
"socials": [
  { "label": "GitHub", "icon": "github", "href": "https://github.com/your-username" },
  { "label": "Email", "icon": "email", "href": "$email" }
],
"footer": { "text": "", "note": "Made with care" }
```

链接留空会隐藏。`navigation` 项可额外指定 `newTab`，以及 `screen: true`（最多 3 项）将真实导航同步到 CRT。默认不包含 About / Work 等不存在的页面。

## 作品、软盘颜色与图片

每个 `projects` 数组元素对应一张软盘。例如：

```json
{
  "title": "My Project",
  "desc": "A short introduction to my interactive project.",
  "color": "#507aba",
  "link": "https://example.com/project/",
  "screen": {
    "titleSize": 40,
    "descriptionSize": 17,
    "buttonSize": 18,
    "buttonText": "View project",
    "image": {
      "src": "./assets/projects/my-project.png",
      "alt": "A screenshot of my project",
      "fit": "cover"
    }
  },
  "embed": { "enabled": true, "width": 1300, "height": 980 }
}
```

- `color`：六位十六进制颜色，**同步软盘外壳和标签配色**。模型光照会影响屏幕上看到的颜色。
- `title`：同步软盘纸标签、介绍标题和项目选择器；纸标签自动换行。
- `desc`：介绍页正文。建议约 200 个英文字符以内，详细内容放在项目网页中。
- `link`：项目地址。留空或设为 `"#"`、且没有单独的嵌入地址时，仅展示介绍，不显示无效打开按钮。
- `screen.image.src`：实际图片文件路径。先添加文件，再修改配置；留空隐藏配图。
- `fit: "cover"` 等比填满并裁切；`"contain"` 完整等比显示，可能留边。旧 `"concept"` 仅保留兼容，不建议新配置使用。
- PNG、JPG、WebP、SVG 可作为配图。推荐同站点资源；跨域图片需要允许 CORS，否则显示图片说明。

介绍采用顶部标题、大幅截图、下方正文和全宽描边按钮的布局。逻辑画布为 640 × 480；默认标题 / 正文 / 按钮为 40 / 17 / 18 px。顶层 `screen` 定义全局默认值，单个项目的 `screen` 可覆盖。允许字号范围分别为 24-60、14-28、14-26；极长文案或最大字号可能超出固定大小的卡片。

示例截图位于 [assets/projects/](assets/projects/)，来源及第三方内容署名见 [素材说明](assets/projects/README.md)。替换这些图片和文案，使其准确反映自己的作品。

## 在 Mac 中打开项目

点击 CRT 内或屏幕下方的 **View project**，真实项目网页会在电脑屏幕内的 iframe 中打开，可操作其按钮、输入框和画布，而不只是显示截图。

- 默认使用项目 `link`；可通过 `embed.url` 提供独立的嵌入地址。
- `embed.width` / `embed.height` 是项目网页的虚拟视口，默认 1300 × 980。整个网页随 CRT 等比缩放，不分别拉伸横纵轴；不匹配的比例会留边。
- 宽度范围为 320-1920，高度为 240-1440。`embed.enabled: false` 改为独立打开。
- 项目介绍和交互网页共用机位；切换 **Intro** 不会重置手动缩放。
- 切换作品或退盘会移除旧 iframe，停止旧页面的运行和声音。
- 第三方站点可能用 CSP / X-Frame-Options 禁止嵌入。模板不能绕过该限制；使用外部打开按钮，或为自己的项目提供允许嵌入的地址。
- iframe 内部保留项目自身滚动与缩放；屏幕外的滚轮控制电脑机位。跨域 iframe 聚焦时，Esc 可能由项目自身处理，外部 Intro / Eject 按钮始终可用。

## 双语简历

点击右上角文件图标打开简历弹窗。支持中文 / English 切换、逐页 PDF 预览、下载当前语言的原始 PDF、独立打开。

目前附带两份**明确标注为占位、非真实简历**的 PDF，可直接体验。准备正式简历后，在 `assets/resume/` 放入两个 PDF 并更新：

```json
"resume": {
  "enabled": true,
  "label": "简历 / CV",
  "defaultLanguage": "zh",
  "zh": { "src": "./assets/resume/resume-zh.pdf", "filename": "My-Resume-ZH.pdf" },
  "en": { "src": "./assets/resume/resume-en.pdf", "filename": "My-Resume-EN.pdf" }
}
```

- `label` 设置图标的悬停提示及无障碍名称。
- `defaultLanguage` 为 `zh` 或 `en`；切换文件不会自动翻译 PDF。
- `filename` 是下载名称，只填写以 `.pdf` 结尾的文件名，不包含目录。
- `src` 留空会显示该语言尚未提供；`enabled: false` 隐藏整个入口。
- 单份文件不超过 20 MB。推荐同站点 PDF；外部文件需要允许 CORS，跨域失败时保留独立打开链接。
- 通过内置 PDF.js 渲染，不依赖浏览器 PDF 插件。阅读、滚动和关闭简历不会改变背后的场景或退盘。

## 操作与响应式布局

| 操作 | 结果 |
| --- | --- |
| 点击待选软盘 | 插入作品，随后相机移到放大的介绍位置 |
| 点击已插入软盘 / Eject / Esc | 退盘并返回初始最远位置 |
| 屏幕外鼠标滚轮 / − / + | 在有限范围内缩放电脑 |
| Reset | 有作品时回到插入机位；无作品时回到初始位置 |
| Previous / Next | 切换项目，放大后待选软盘出画时仍可使用 |
| 画布聚焦后左右方向键、Enter / Space | 选择并插入软盘 |

初始最远位置、插入后的放大位置和手动近端分别控制。插入后的取景优先保留 **CRT 和已插入软盘**；电脑外壳和待选软盘可离开画面。不同宽高比使用不同软盘排列，手机端自动重算机位，不能简单套用桌面的固定相机坐标。

页面使用固定动态视口，不产生整页滚动条；PDF、项目 iframe、署名弹层等内部内容保留独立滚动。支持 `prefers-reduced-motion`。

## 测试与目录

测试需要 Node.js 22 或更新版本，无需安装 npm 依赖：

```bash
npm test
```

测试涵盖配置校验、软盘真实模型与标签、插入尺寸及动画、相机边界、介绍 / 交互机位一致性、iframe 投影、PDF 校验与语言切换。发布前验证了 66 项测试。

可选的 [Demo 录制工具](demo/README.md) 使用 `?demo=record` 开启，直接下载 WebM，无需上传接口或独立后端。它只记录本页面的画布和 DOM，不包含跨域项目 iframe 的内容。

```text
macintosh-portfolio/
├── index.html                 # 页面结构与样式
├── config.json                # 当前作品集配置
├── config.example.json        # 通用配置起点
├── app.mjs / configuration.mjs
├── hero.mjs / scene-*.mjs      # 3D 场景与动画
├── project-*.mjs               # 介绍、纸标签
├── screen-portal.mjs           # CRT 内交互网页
├── resume*.mjs / resume-preview.html
├── assets/                    # 模型、截图、双语 PDF
├── vendor/                    # Three.js、html2canvas、PDF.js 与许可证
├── tests/                     # Node 内置测试
└── tools/                     # 仓库原有模型编辑工具
```

原有 `CONCEPT.md`、`WORKLOG.md`、`models/` 和 `tools/` 作为设计 / 工具资料保留，不是当前运行时的配置入口。

## 静态部署

将本目录的运行文件与 `assets/`、`vendor/` 保持相对路径上传到静态站点即可；没有构建产物。可放在站点根目录，也可放在 `/macintosh-portfolio/` 等子目录。部署服务需正确提供 `.mjs` JavaScript、`.wasm` WebAssembly 和 PDF 文件。

更新模板仓库不会自动发布你的个人站点。使用 GitHub Pages 时，配置要发布的分支 / 目录或适合自己的工作流；若发布仓库根目录，模板位于该站点的 `/macintosh-portfolio/` 路径。

只上传需要公开的资源。`tests/`、`docs/` 和旧设计工具不影响模板运行，部署时可省略；不要遗漏简历的 `resume-preview.html`、`resume-preview.mjs` 或 `vendor/pdfjs/`。

## 许可与署名

- 本仓库代码：[MIT](../LICENSE)。
- Macintosh 模型：Daz，[Macintosh 128K Computer (1984)](https://skfb.ly/6SLnE)，[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)。**该模型带有非商业限制**，不应把仓库代码的 MIT 许可当作模型的商用授权。
- 软盘模型：Kyan0s，[Floppy Disk 3.5](https://skfb.ly/Jnrs)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。
- Three.js r160：[MIT](vendor/three/LICENSE)。
- html2canvas：[MIT](vendor/html2canvas.LICENSE)。
- PDF.js 5.6.205：[Apache-2.0](vendor/pdfjs/LICENSE)，运行所需字体等文件随包保留其许可证。
- 示例项目截图以及截图内的地图、模型和页面内容仍归各自来源，见 [预览来源](assets/projects/README.md)。

请保留必要署名；原页面的 Model credits 入口仍可查看模型来源。

## English

A retro Macintosh-style interactive portfolio. Click a colorful floppy disk to insert it into the computer, read the project introduction on the CRT, and open the actual project website inside the screen. Built with HTML, ES modules, Three.js, html2canvas, and PDF.js; no framework, build step, or runtime CDN is required.

### Quick start

Start an HTTP server from this directory (requires Python 3):

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [http://localhost:4173/](http://localhost:4173/). If Node.js is installed, you can also run `npm run dev`, which invokes the same Python command. No `npm install` is needed.

**Do not open `file://.../index.html` directly.** Models, ES modules, configuration, and PDF previews require HTTP(S). Your browser must support WebGL, ES modules, Web Workers, and native dialogs. Check hardware acceleration if the 3D scene cannot be displayed.

### Personalize with one configuration file

Edit [config.json](config.json). [config.example.json](config.example.json) provides generic profile and social-link examples. Back up your current configuration before copying the example to `config.json`.

Configuration is validated when loaded; errors appear in the controls area at the bottom of the page. JSON requires double quotes and does not support comments or trailing commas. Configuration files, PDFs, and images are public static resources: **never include passwords, API keys, or other secrets**.

| Field | Purpose |
| --- | --- |
| `profile.name` / `profile.title` | Header name and professional title; also used to generate the default browser title |
| `profile.email` | Email address without `mailto:`; other links can reference it with `$email` |
| `site.language` | HTML document language, such as `en` or `zh-CN`; does not automatically translate project copy |
| `site.pageTitle` / `site.description` | Browser title and description; generated automatically when empty |
| `socials` | Up to 5 top-right links; supports `github`, `linkedin`, and `email` icons |
| `navigation` | Defaults to `[]`; add only existing pages, up to 6 items |
| `footer.text` | Complete footer text; takes precedence when nonempty and does not change automatically with the profile name |
| `footer.note` | Appended to the generated copyright text when `footer.text` is empty |
| `projects` | 1–8 projects, defining the number and order of floppy disks |
| `screen` | Global defaults for introduction font sizes, button text, and images |
| `resume` | Résumé icon, Chinese/English PDFs, default language, and download filenames |

`profile.initials` is retained for backward compatibility. Project introductions no longer display AM or name initials.

#### Profile and social links

Replace the corresponding fields with a configuration fragment such as:

```json
"profile": {
  "name": "Your Name",
  "title": "Designer & Developer",
  "email": "hello@example.com"
},
"socials": [
  { "label": "GitHub", "icon": "github", "href": "https://github.com/your-username" },
  { "label": "Email", "icon": "email", "href": "$email" }
],
"footer": { "text": "", "note": "Made with care" }
```

Empty links are hidden. Navigation items can also specify `newTab` and `screen: true`; up to 3 screen navigation items can appear on the CRT. Nonexistent About/Work pages are not included by default.

### Projects, floppy colors, and images

Each entry in the `projects` array represents one floppy disk. For example:

```json
{
  "title": "My Project",
  "desc": "A short introduction to my interactive project.",
  "color": "#507aba",
  "link": "https://example.com/project/",
  "screen": {
    "titleSize": 40,
    "descriptionSize": 17,
    "buttonSize": 18,
    "buttonText": "View project",
    "image": {
      "src": "./assets/projects/my-project.png",
      "alt": "A screenshot of my project",
      "fit": "cover"
    }
  },
  "embed": { "enabled": true, "width": 1300, "height": 980 }
}
```

- `color`: a six-digit hexadecimal color applied to **both the floppy shell and its label**. Scene lighting affects the displayed color.
- `title`: used on the paper label, introduction heading, and project picker. Paper labels wrap automatically.
- `desc`: introduction body text. Aim for approximately 200 English characters or fewer; put detailed information on the project website.
- `link`: project URL. If empty or `"#"`, with no separate embed URL, only the introduction is shown and no invalid open button appears.
- `screen.image.src`: actual image file path. Add the file before updating the configuration; leave empty to hide the image.
- `fit: "cover"` fills the image area proportionally and crops it; `"contain"` shows the entire image proportionally and may leave margins. The legacy `"concept"` value is retained only for compatibility and is not recommended for new configurations.
- PNG, JPG, WebP, and SVG images are supported. Same-origin assets are recommended. Cross-origin images need CORS permission; otherwise the image description is shown.

Introductions use a top heading, large screenshot, body text below, and a full-width outlined button. The logical canvas is 640 × 480. Default heading/body/button font sizes are 40/17/18 px. Top-level `screen` settings provide defaults that each project's `screen` can override. Allowed size ranges are 24–60, 14–28, and 14–26 respectively. Very long text or maximum font sizes can overflow the fixed-size card.

Example screenshots are in [assets/projects/](assets/projects/); see the [asset notes](assets/projects/README.md) for sources and third-party credits. Replace the images and copy so they accurately describe your own work.

### Open projects inside the Mac

Click **View project** inside the CRT or below the screen to open the actual project website in an iframe inside the computer. Users can interact with its buttons, inputs, and canvases rather than merely viewing a screenshot.

- The project `link` is used by default. Set `embed.url` for a separate embed address.
- `embed.width` / `embed.height` define the embedded website's virtual viewport, defaulting to 1300 × 980. The entire page scales proportionally with the CRT; horizontal and vertical axes are not stretched independently. Mismatched aspect ratios leave margins.
- Supported width is 320–1920; height is 240–1440. Set `embed.enabled: false` to open the project separately.
- Project introductions and interactive pages share the same camera position. Switching to **Intro** does not reset manual zoom.
- Switching projects or ejecting a disk removes the previous iframe, stopping that page and its audio.
- Third-party sites may block embedding with CSP or X-Frame-Options. The template cannot bypass this. Use the external-open control, or provide an embed-friendly URL for your own project.
- Embedded projects retain their own scrolling and zooming. Scrolling outside the screen controls the computer's camera. When a cross-origin iframe has focus, the project may handle Esc itself; the external Intro/Eject controls remain available.

### Bilingual résumés

Click the document icon in the top-right corner to open the résumé dialog. It supports Chinese/English switching, page-by-page PDF preview, downloading the original PDF in the selected language, and opening it separately.

Two PDFs **clearly marked as placeholders, not real résumés**, are included for testing. When your actual résumés are ready, put both PDFs in `assets/resume/` and update:

```json
"resume": {
  "enabled": true,
  "label": "简历 / CV",
  "defaultLanguage": "zh",
  "zh": { "src": "./assets/resume/resume-zh.pdf", "filename": "My-Resume-ZH.pdf" },
  "en": { "src": "./assets/resume/resume-en.pdf", "filename": "My-Resume-EN.pdf" }
}
```

- `label` sets the icon's tooltip and accessible name.
- `defaultLanguage` is `zh` or `en`. Switching files does not translate their contents.
- `filename` is the download name: use a filename ending in `.pdf`, without a directory.
- An empty `src` shows that the language is not yet available. `enabled: false` hides the entire résumé entry point.
- Each file must be no larger than 20 MB. Same-origin PDFs are recommended; external files require CORS permission. If cross-origin loading fails, the separate-open link remains available.
- PDFs are rendered with the bundled PDF.js, not a browser PDF plugin. Reading, scrolling, or closing the résumé does not change the scene behind it or eject the disk.

### Controls and responsive layout

| Action | Result |
| --- | --- |
| Click an available floppy | Insert the project, then animate the camera to the enlarged introduction position |
| Click the inserted floppy / Eject / Esc | Eject the disk and return to the initial farthest position |
| Mouse wheel outside the CRT / − / + | Zoom the computer within a bounded range |
| Reset | Return to the insertion position if a project is active, or the initial position otherwise |
| Previous / Next | Switch projects, including when available disks are outside the zoomed view |
| Left/right arrows, Enter/Space with the canvas focused | Select and insert a disk |

The initial farthest position, insertion close-up, and manual near limit are controlled separately. Insertion framing prioritizes **the CRT and inserted floppy**; the computer casing and available disks may leave the frame. Different aspect ratios use different disk arrangements. Mobile layouts recalculate camera framing instead of reusing fixed desktop coordinates.

The page uses a fixed dynamic viewport without page-level scrollbars. Internal content such as PDFs, project iframes, and credits panels retains independent scrolling. `prefers-reduced-motion` is supported.

### Tests and directory structure

Tests require Node.js 22 or later, with no npm dependencies to install:

```bash
npm test
```

Tests cover configuration validation, actual floppy models and labels, insertion dimensions and animation, camera limits, consistent introduction/interactive camera positions, iframe projection, PDF validation, and language switching. The release was verified with 66 tests.

The optional [demo recorder](demo/README.md) is enabled with `?demo=record` and downloads WebM directly, without an upload endpoint or separate backend. It records this page's canvas and DOM only, not cross-origin project iframe contents.

```text
macintosh-portfolio/
├── index.html                 # Page structure and styles
├── config.json                # Current portfolio configuration
├── config.example.json        # Generic starting configuration
├── app.mjs / configuration.mjs
├── hero.mjs / scene-*.mjs      # 3D scene and animation
├── project-*.mjs               # Introductions and paper labels
├── screen-portal.mjs           # Interactive websites inside the CRT
├── resume*.mjs / resume-preview.html
├── assets/                    # Models, screenshots, bilingual PDFs
├── vendor/                    # Three.js, html2canvas, PDF.js, and licenses
├── tests/                     # Node built-in tests
└── tools/                     # Existing model editing tools
```

The original `CONCEPT.md`, `WORKLOG.md`, `models/`, and `tools/` are retained as design/tooling references; they are not the current runtime configuration entry point.

### Static deployment

Upload this directory's runtime files together with `assets/` and `vendor/`, preserving their relative paths. There is no build output. The template can live at a site's root or in a subdirectory such as `/macintosh-portfolio/`. Your host must serve `.mjs` JavaScript, `.wasm` WebAssembly, and PDF files with the appropriate content types.

Updating the template repository does not automatically publish your personal site. For GitHub Pages, configure the branch/directory or workflow to publish. If the repository root is published, the template lives at the site's `/macintosh-portfolio/` path.

Upload only resources intended to be public. `tests/`, `docs/`, and legacy design tools are not needed at runtime and may be omitted from deployment. Keep `resume-preview.html`, `resume-preview.mjs`, and `vendor/pdfjs/` for résumé support.

### License and attribution

- Repository code: [MIT](../LICENSE).
- Macintosh model: Daz, [Macintosh 128K Computer (1984)](https://skfb.ly/6SLnE), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). **This model has a noncommercial restriction.** The code's MIT license does not grant commercial rights to the model.
- Floppy disk model: Kyan0s, [Floppy Disk 3.5](https://skfb.ly/Jnrs), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Three.js r160: [MIT](vendor/three/LICENSE).
- html2canvas: [MIT](vendor/html2canvas.LICENSE).
- PDF.js 5.6.205: [Apache-2.0](vendor/pdfjs/LICENSE); bundled runtime fonts and related files retain their own licenses.
- Sample project screenshots, including maps, models, and page content within them, retain their respective source ownership and credits. See [preview sources](assets/projects/README.md).

Retain required attribution. The page's Model credits control continues to show model sources.
