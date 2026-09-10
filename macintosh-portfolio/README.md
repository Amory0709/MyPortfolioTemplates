# Macintosh Portfolio

English · [简体中文](README.zh-CN.md)

A retro Macintosh-style interactive portfolio. Click a colorful floppy disk to insert it into the computer, read the project introduction on the CRT, and open the actual project website inside the screen. Built with HTML, ES modules, Three.js, html2canvas, and PDF.js; no framework, build step, or runtime CDN is required.

![Preview](docs/preview.png)

## Quick start

Start an HTTP server from this directory (requires Python 3):

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open [http://localhost:4173/](http://localhost:4173/). If Node.js is installed, you can also run `npm run dev`, which invokes the same Python command. No `npm install` is needed.

**Do not open `file://.../index.html` directly.** Models, ES modules, configuration, and PDF previews require HTTP(S). Your browser must support WebGL, ES modules, Web Workers, and native dialogs. Check hardware acceleration if the 3D scene cannot be displayed.

## Personalize with one configuration file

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

### Profile and social links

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

## Projects, floppy colors, and images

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

## Open projects inside the Mac

Click **View project** inside the CRT or below the screen to open the actual project website in an iframe inside the computer. Users can interact with its buttons, inputs, and canvases rather than merely viewing a screenshot.

- The project `link` is used by default. Set `embed.url` for a separate embed address.
- `embed.width` / `embed.height` define the embedded website's virtual viewport, defaulting to 1300 × 980. The entire page scales proportionally with the CRT; horizontal and vertical axes are not stretched independently. Mismatched aspect ratios leave margins.
- Supported width is 320–1920; height is 240–1440. Set `embed.enabled: false` to open the project separately.
- Project introductions and interactive pages share the same camera position. Switching to **Intro** does not reset manual zoom.
- Switching projects or ejecting a disk removes the previous iframe, stopping that page and its audio.
- Third-party sites may block embedding with CSP or X-Frame-Options. The template cannot bypass this. Use the external-open control, or provide an embed-friendly URL for your own project.
- Embedded projects retain their own scrolling and zooming. Scrolling outside the screen controls the computer's camera. When a cross-origin iframe has focus, the project may handle Esc itself; the external Intro/Eject controls remain available.

## Bilingual résumés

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

## Controls and responsive layout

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

## Tests and directory structure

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

## Static deployment

Upload this directory's runtime files together with `assets/` and `vendor/`, preserving their relative paths. There is no build output. The template can live at a site's root or in a subdirectory such as `/macintosh-portfolio/`. Your host must serve `.mjs` JavaScript, `.wasm` WebAssembly, and PDF files with the appropriate content types.

Updating the template repository does not automatically publish your personal site. For GitHub Pages, configure the branch/directory or workflow to publish. If the repository root is published, the template lives at the site's `/macintosh-portfolio/` path.

Upload only resources intended to be public. `tests/`, `docs/`, and legacy design tools are not needed at runtime and may be omitted from deployment. Keep `resume-preview.html`, `resume-preview.mjs`, and `vendor/pdfjs/` for résumé support.

## License and attribution

- Repository code: [MIT](../LICENSE).
- Macintosh model: Daz, [Macintosh 128K Computer (1984)](https://skfb.ly/6SLnE), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). **This model has a noncommercial restriction.** The code's MIT license does not grant commercial rights to the model.
- Floppy disk model: Kyan0s, [Floppy Disk 3.5](https://skfb.ly/Jnrs), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- Three.js r160: [MIT](vendor/three/LICENSE).
- html2canvas: [MIT](vendor/html2canvas.LICENSE).
- PDF.js 5.6.205: [Apache-2.0](vendor/pdfjs/LICENSE); bundled runtime fonts and related files retain their own licenses.
- Sample project screenshots, including maps, models, and page content within them, retain their respective source ownership and credits. See [preview sources](assets/projects/README.md).

Retain required attribution. The page's Model credits control continues to show model sources.
