# MyPortfolioTemplates

[中文](#中文) · [English](#english)

## 中文

可配置、可自托管的个人作品集模板。当前包含一个基于 Three.js 的 Macintosh 交互作品集。

## Macintosh Portfolio

用彩色软盘选择作品，在 Macintosh 屏幕中阅读介绍、浏览图片，并直接与项目网页交互。

![Macintosh portfolio preview](macintosh-portfolio/docs/preview.png)

- 原始 3D Macintosh 和软盘模型、插入 / 退盘动画、滚轮缩放。
- 响应式布局，页面本身无滚动溢出。
- 每个作品独立配置标题、简介、图片、链接及软盘颜色。
- 项目介绍与交互网页共用机位，已插入的软盘保持可点击。
- 简历图标入口，中英文 PDF 切换、内置预览与下载；附带明确标注的占位 PDF。
- 姓名、职业、邮箱、社交链接、版权文字均通过 JSON 配置。
- 静态文件，无需构建；运行库已随模板提供。

### 本地运行

需要 Python 3：

```bash
git clone https://github.com/Amory0709/MyPortfolioTemplates.git
cd MyPortfolioTemplates/macintosh-portfolio
python3 -m http.server 4173 --bind 127.0.0.1
```

打开 [http://localhost:4173/](http://localhost:4173/)。不要直接双击 `index.html`，`file://` 会限制模块和模型加载。

### 换成自己的作品集

编辑 [`macintosh-portfolio/config.json`](macintosh-portfolio/config.json)，或以 [`config.example.json`](macintosh-portfolio/config.example.json) 为起点。保存后刷新页面即可。线上站点需要重新上传修改后的文件。

详见 **[模板使用说明](macintosh-portfolio/README.md)**：配置字段、作品嵌入、简历、测试和静态部署。

## 许可与署名

仓库代码采用 [MIT License](LICENSE)。第三方模型、运行库和示例项目素材保留各自许可，不因本仓库的 MIT 许可而改变。

尤其注意：随附 Macintosh 模型标注为 **CC BY-NC 4.0**，不是可自由商用的 MIT 素材。模型和运行库署名见 [模板许可说明](macintosh-portfolio/README.md#许可与署名)；页面底部也保留 Model credits。

Made with GPT-6 Astra. Respect to Steve Jobs.

## English

Configurable, self-hostable portfolio templates. The repository currently includes an interactive Macintosh portfolio built with Three.js.

### Macintosh Portfolio

Select a project with a colorful floppy disk, read its introduction and view screenshots on the Macintosh screen, then interact with the actual project website inside the CRT.

- Original 3D Macintosh and floppy disk models, insertion/ejection animations, and mouse-wheel zoom.
- Responsive layouts without page-level scroll overflow.
- Per-project titles, descriptions, images, links, and floppy disk colors.
- A shared camera position for project introductions and interactive websites; the inserted disk remains clickable.
- A résumé icon with Chinese/English PDF switching, built-in preview, and downloads. Clearly labeled placeholder PDFs are included.
- Name, professional title, email, social links, and footer credits configured through JSON.
- Static files with bundled runtime libraries; no build step required.

### Run locally

Requires Python 3:

```bash
git clone https://github.com/Amory0709/MyPortfolioTemplates.git
cd MyPortfolioTemplates/macintosh-portfolio
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [http://localhost:4173/](http://localhost:4173/). Do not double-click `index.html`: `file://` restricts module and model loading.

### Make it your own

Edit [`macintosh-portfolio/config.json`](macintosh-portfolio/config.json), or start from [`config.example.json`](macintosh-portfolio/config.example.json). Save and refresh the page. For a hosted site, upload the changed files again.

See the **[English template guide](macintosh-portfolio/README.md#english)** for configuration fields, project embedding, résumés, tests, and static deployment.

### License and attribution

Repository code is provided under the [MIT License](LICENSE). Third-party models, libraries, and sample project assets retain their own licenses; the repository's MIT license does not replace them.

In particular, the bundled Macintosh model is licensed under **CC BY-NC 4.0** and is **not an unrestricted commercial-use MIT asset**. See [License and attribution](macintosh-portfolio/README.md#license-and-attribution) for model and library credits. The page also retains its Model credits control.

Made with GPT-6 Astra. Respect to Steve Jobs.
