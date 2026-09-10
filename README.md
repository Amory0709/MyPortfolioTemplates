# MyPortfolioTemplates

English · [简体中文](README.zh-CN.md)

Configurable, self-hostable portfolio templates. The repository currently includes an interactive Macintosh portfolio built with Three.js.

## Macintosh Portfolio

Select a project with a colorful floppy disk, read its introduction and view screenshots on the Macintosh screen, then interact with the actual project website inside the CRT.

![Macintosh portfolio preview](macintosh-portfolio/docs/preview.png)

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

See the **[English template guide](macintosh-portfolio/README.md)** for configuration fields, project embedding, résumés, tests, and static deployment.

## License and attribution

Repository code is provided under the [MIT License](LICENSE). Third-party models, libraries, and sample project assets retain their own licenses; the repository's MIT license does not replace them.

In particular, the bundled Macintosh model is licensed under **CC BY-NC 4.0** and is **not an unrestricted commercial-use MIT asset**. See [License and attribution](macintosh-portfolio/README.md#license-and-attribution) for model and library credits. The page also retains its Model credits control.

Made with GPT-6 Astra. Respect to Steve Jobs.
