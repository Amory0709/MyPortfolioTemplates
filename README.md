# MyPortfolioTemplates

English · [简体中文](README.zh-CN.md)

Configurable, self-hostable portfolio templates. The repository currently includes an interactive Macintosh portfolio built with Three.js.

## Macintosh Portfolio

[Open the live template demo](https://amory0709.github.io/MyPortfolioTemplates/)

Insert a colorful floppy to explore one of eight fictional design studies. Each disk opens a local sample page inside the Macintosh screen.

![Macintosh portfolio preview](macintosh-portfolio/docs/preview.png)

- Original 3D Macintosh and floppy disk models, insertion/ejection animations, and mouse-wheel zoom.
- Mobile keeps the computer fixed while only the real 3D floppy row scrolls sideways, preserving desktop angles without page-level overflow.
- Pointer-reactive liquid glass fills the CRT. The text and View project button stay sharp, and a pixel cursor marks interactive elements.
- An animated dashed Happy Macintosh while models load, with reduced-motion and failure states.
- Per-project titles, descriptions, images, links, and floppy disk colors.
- A shared camera position for project introductions and interactive websites; the inserted disk remains clickable.
- A top-right résumé icon and a double-clickable `Resume.pdf` desktop file open the same Chinese/English preview and download dialog. Clearly labeled placeholder PDFs are included.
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

### GitHub Pages preview

The included [Pages workflow](.github/workflows/pages.yml) tests the template and publishes it automatically when `main` is updated. It can also be run manually from Actions. This demo is separate from the author's personal homepage.

For your own fork, select **Settings → Pages → Source → GitHub Actions**, then run the workflow. The template is published at your repository's Pages URL, with no additional `/macintosh-portfolio/` suffix.

### Make it your own

Edit [`macintosh-portfolio/config.json`](macintosh-portfolio/config.json), or start from [`config.example.json`](macintosh-portfolio/config.example.json). Save and refresh the page. For a hosted site, upload the changed files again.

The template uses array order for its eight disks. To sort dated projects instead, set `site.projectOrder` to `date-desc` or `date-asc`.

When updating a customized copy, keep your configuration and assets. Update the HTML, runtime modules, and `mac-cursors.css` together.

See the **[English template guide](macintosh-portfolio/README.md)** for configuration fields, project embedding, résumés, tests, and static deployment.

## License and attribution

Repository code is provided under the [MIT License](LICENSE). Third-party models and libraries retain their own licenses.

In particular, the bundled Macintosh model is licensed under **CC BY-NC 4.0** and is **not an unrestricted commercial-use MIT asset**. See [License and attribution](macintosh-portfolio/README.md#license-and-attribution) for model and library credits. The page also retains its Model credits control.

Made with GPT-6 Astra. Respect to Steve Jobs.
