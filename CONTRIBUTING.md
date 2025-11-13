# Contributing

[中文见下](#贡献指南-中文)

Thank you for your interest in contributing! This project is a static web UI (HTML/CSS/JS) for generating DeepSpeed configs. Contributions of any size are welcome: bug reports, UX tweaks, new fields, docs, and translations.

## Getting Started
- Open `index.html` directly in your browser, or run a local static server:
  ```powershell
  python -m http.server 5500
  # then open http://localhost:5500/
  ```
- Main files:
  - `index.html` (page shell)
  - `assets/styles.css` (styles)
  - `assets/app.js` (logic + rendering + i18n)
  - `examples/` (sample configs)

## Development Tips
- Keep UX aligned with how engineers write `deepspeed.json`:
  - Optimizer + Scheduler together
  - AIO shown only when ZeRO Offload uses NVMe; otherwise removed from output
  - Clear disabled reasons (badges), with i18n for CN/EN
- Prefer minimal, focused changes. Avoid unrelated refactors.
- Add/extend i18n entries in both `zh` and `en` blocks.

## Issues
- Please include:
  - Browser and OS versions
  - Repro steps and expected behavior
  - A minimal sample config if relevant

## Pull Requests
- Branch from `main`.
- Keep PRs small and focused; include a short rationale.
- For UI changes, add before/after notes or screenshots if helpful.
- Ensure no console errors and the preview JSON updates correctly.

## Coding Style
- Vanilla JS, no build step.
- Prefer readable names over abbreviations.
- Avoid heavy dependencies; this is a static app.

## License
- By contributing, you agree your contributions are licensed under the repository’s LICENSE (MIT).

---

## 贡献指南（中文）

感谢你愿意贡献本项目！本项目是一个用于生成 DeepSpeed 配置的静态 Web UI（HTML/CSS/JS）。欢迎任何形式的贡献：问题反馈、交互改进、新字段支持、文档与翻译。

## 本地开发
- 可直接在浏览器打开 `index.html`，或启动本地静态服务器：
  ```powershell
  python -m http.server 5500
  # 打开 http://localhost:5500/
  ```
- 主要文件：
  - `index.html`（页面骨架）
  - `assets/styles.css`（样式）
  - `assets/app.js`（逻辑与渲染，包含多语言）
  - `examples/`（示例配置）

## 开发原则
- 交互应贴合工程师编写 `deepspeed.json` 的心智模型：
  - 优化器与调度器合并展示
  - AIO 仅在 ZeRO 的 Offload 选择 NVMe 时显示，否则不写入 JSON
  - 提示徽标（禁用原因）支持中英文
- 变更应小而专注，避免无关重构。
- 若新增字段或文案，请同时更新中英文 i18n。

## 提 Issue
- 请尽量提供：
  - 浏览器与操作系统信息
  - 复现步骤与期望行为
  - 最小示例配置（如适用）

## 提交 PR
- 从 `main` 分支创建分支。
- 保持 PR 聚焦，包含简短的动机说明。
- UI 改动建议附“前后对比”或说明。
- 确保浏览器无报错，右侧 JSON 预览能正确更新。

## 代码风格
- 纯原生 JS，无构建步骤。
- 命名清晰可读，避免过度缩写。
- 避免引入重量级依赖，本项目定位为静态应用。

## 许可
- 贡献即表示同意你的贡献以仓库许可证（MIT）授权。
