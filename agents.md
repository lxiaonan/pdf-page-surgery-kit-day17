# Agents Guide

## Project Purpose

PDF Page Surgery Kit Day17 is a static, local-first PDF utility. It helps users import PDFs, inspect page counts, build a page operation plan, generate a new PDF locally, download it, and copy an operation report.

The practical bar is direct: users must be able to remove/extract/reorder/merge PDF pages without uploading private files.

## File Map

- `index.html`: App shell, import zone, three.js visualizer, file list, page plan controls, output section, history.
- `src/styles.css`: Trellis-style three-pane utility layout, visual system, responsive behavior, three.js stage, file rows, page chips, focus states.
- `src/app.js`: PDF import, demo PDF generation, range parsing, page copy/merge logic, three.js page-stack rendering, download, report, history, i18n.
- `.github/workflows/pages.yml`: GitHub Pages workflow deployment.
- `docs/screenshot.png`: Required screenshot.
- `docs/demo.gif`: Required demo GIF.
- `docs/demo-plan.json`: Demo capture plan.
- `README.md`: Bilingual docs and beginner guide.
- `agents.md`: This guide.

## Guardrails

- Do not upload user PDFs to a server.
- Keep the app static and GitHub Pages compatible.
- Do not claim OCR, compression, encryption removal, or preview rendering unless actually implemented.
- The three.js preview must stay meaningful: it should visualize source pages versus output pages, not become decorative background noise.
- Keep the Trellis-style layout: left source intake, middle operation stage, right output/history. Do not revert to hero plus repeated card sections.
- Preserve the simple core flow: import PDFs, choose page operation, build plan, download new PDF.
- Handle long filenames and many pages without horizontal overflow.
- If adding dependencies, document why and whether they load from CDN. Current CDN dependencies are `pdf-lib` and `three.js`.
- Keep bilingual UI and README in sync.

## Next-Step Ideas

- Add PDF thumbnail rendering with PDF.js.
- Add drag-and-drop page reorder.
- Add password-protected PDF error messaging.
- Add blank-page detection.
- Add offline vendored `pdf-lib` to remove CDN dependency.
