# MyPortfolioTemplates

[English](README.md) · 简体中文

可配置、可自托管的个人作品集模板。当前包含一个基于 Three.js 的 Macintosh 交互作品集。

## Macintosh Portfolio

[打开模板在线演示](https://amory0709.github.io/MyPortfolioTemplates/)

用彩色软盘选择作品，在 Macintosh 屏幕中阅读介绍、浏览图片，并直接与项目网页交互。

![Macintosh portfolio preview](macintosh-portfolio/docs/preview.png)

- 原始 3D Macintosh 和软盘模型、插入 / 退盘动画、滚轮缩放。
- 手机端电脑固定，仅真实 3D 软盘行左右滑动，保留桌面角度，页面本身无滚动溢出。
- 项目图片铺满屏幕，覆盖毛玻璃，上层展示清晰介绍和 View project 按钮。
- 模型加载时显示虚线 Happy Macintosh 小动画，支持减少动态效果和加载失败状态。
- 每个作品独立配置标题、简介、图片、链接及软盘颜色。
- 项目介绍与交互网页共用机位，已插入的软盘保持可点击。
- 右上角简历图标与桌面可双击的 `Resume.pdf` 共用中英文预览、下载弹窗；附带明确标注的占位 PDF。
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

### GitHub Pages 预览

仓库附带的 [Pages 工作流](.github/workflows/pages.yml) 会在 `main` 更新后测试并自动发布模板，也可在 Actions 中手动运行。此演示独立于作者的个人主页。

Fork 后，在 **Settings → Pages → Source → GitHub Actions** 中启用，再运行工作流。模板发布在该仓库的 Pages 地址，无需额外添加 `/macintosh-portfolio/`。

### 换成自己的作品集

编辑 [`macintosh-portfolio/config.json`](macintosh-portfolio/config.json)，或以 [`config.example.json`](macintosh-portfolio/config.example.json) 为起点。保存后刷新页面即可。线上站点需要重新上传修改后的文件。

`projects` 数组决定软盘和前后切换顺序；需要从新到旧展示时，把新作品放在前面。模板保留示例作品，不导入个人主页的作品列表、日期或品牌配色。

升级已有副本时，请保留自己的配置和素材，并复制更新后的运行文件，包括新增的加载动画、毛玻璃、手机软盘滑动、桌面简历模块。本次也包含右上角图标等间距和项目图片慢加载后的恢复修复。

详见 **[模板使用说明](macintosh-portfolio/README.zh-CN.md)**：配置字段、作品嵌入、简历、测试和静态部署。

## 许可与署名

仓库代码采用 [MIT License](LICENSE)。第三方模型、运行库和示例项目素材保留各自许可，不因本仓库的 MIT 许可而改变。

尤其注意：随附 Macintosh 模型标注为 **CC BY-NC 4.0**，不是可自由商用的 MIT 素材。模型和运行库署名见 [模板许可说明](macintosh-portfolio/README.zh-CN.md#许可与署名)；页面底部也保留 Model credits。

Made with GPT-6 Astra. Respect to Steve Jobs.
