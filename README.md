# PDF Page Surgery Kit Day17

![Screenshot](./docs/screenshot.png)

![Demo](./docs/demo.gif)

## 中文说明

### GitHub Pages

在线使用地址：<https://lxiaonan.github.io/pdf-page-surgery-kit-day17/>

### 这个项目是什么

PDF Page Surgery Kit 是一个本地浏览器 PDF 拆页、删页、重排、合并工具。你可以导入一个或多个 PDF，选择“只保留这些页”“删除这些页”或“全部合并”，再下载新的 PDF。

它解决的是很常见的问题：报销材料、合同、简历、扫描资料经常需要删掉空白页、只抽取几页、合并多个文件，但很多在线 PDF 网站要收费、广告多，或者需要上传隐私文件。

### 今天真实实现了什么

- 多 PDF 拖拽/选择导入。
- 浏览器本地解析 PDF 页数。
- 支持页码范围：例如 `1-2,4`。
- 支持只保留指定页、删除指定页、全部合并。
- 支持正常顺序或倒序输出。
- 使用 `pdf-lib` 在浏览器本地生成新 PDF。
- 使用 `three.js` 渲染源文件页堆和输出页堆的 3D 预览。
- 下载新 PDF。
- 复制操作报告。
- 本地保存最近 5 次处理历史。
- 中英文 UI 切换。
- Trellis 式三栏手术台布局：左侧导入源文件，中间定义页码方案和 3D 预览，右侧下载输出和查看历史。

### 创新点

它不是普通的“上传 PDF 到服务器处理”，而是一个本地 PDF 页面手术台：左侧导入源文件，中间制定页码方案和查看 3D 页堆，右侧下载结果与报告。布局按任务流设计，不再用一堆卡片堆页面。

### 当天灵感来源

- linux.do：关于免费 PDF 工具、本地部署工具和隐私文件处理的需求讨论。
- 掘金：浏览器本地 PDF 处理、前端文件处理、`pdf-lib` 相关内容。
- 近期用户反馈：每日项目必须打开就知道能解决什么具体问题。

### 小白使用步骤

1. 打开 GitHub Pages 在线地址。
2. 把 PDF 拖到页面中间，或者点击“选择 PDF”。
3. 如果只是合并，模式选择“全部合并”。
4. 如果只要某几页，选择“只保留这些页”，输入 `1-2,4` 这种范围。
5. 如果要删除某几页，选择“删除这些页”，输入要删除的页码。
6. 选择正常顺序或倒序。
7. 点击“生成预览计划”。
8. 确认右侧输出页顺序。
9. 点击“下载新 PDF”。

### 隐私说明

PDF 不会上传服务器。文件读取、拆页、合并和新 PDF 生成都在浏览器本地完成。外部资源是 `pdf-lib` 和 `three.js` 的 CDN 文件，分别用于 PDF 处理和 3D 页堆预览。

### 本地运行

```powershell
python -m http.server 4177
```

然后打开：

```text
http://127.0.0.1:4177/
```

## English

### GitHub Pages

Use it online: <https://lxiaonan.github.io/pdf-page-surgery-kit-day17/>

### What This Project Is

PDF Page Surgery Kit is a local browser PDF page split, delete, reorder, and merge tool. Import one or more PDFs, choose “keep these pages”, “delete these pages”, or “merge all”, then download a new PDF.

It solves a common task: reimbursement documents, contracts, resumes, and scanned files often need blank pages removed, selected pages extracted, or several files merged. Many online PDF tools are paid, ad-heavy, or require uploading private files.

### Implemented Today

- Multi-PDF drag-and-drop / picker import.
- Local browser PDF page-count parsing.
- Page ranges such as `1-2,4`.
- Keep selected pages, delete selected pages, or merge all pages.
- Normal or reverse output order.
- New PDF generation in the browser with `pdf-lib`.
- 3D source/output page stack preview rendered with `three.js`.
- Download processed PDF.
- Copy operation report.
- Local history for latest 5 operations.
- Chinese / English UI toggle.
- Trellis-style three-pane surgery layout: source import on the left, page plan and 3D preview in the middle, output download and history on the right.

### Differentiator

This is not a server-upload PDF tool. It is a local PDF page surgery bench: source files on the left, page plan and 3D stack preview in the middle, output download and report on the right. The layout follows the task flow instead of stacking repeated cards.

### Same-Day Inspiration Sources

- linux.do: discussions around free PDF tools, local utilities, and private document handling.
- Juejin: browser-local PDF processing, frontend file handling, and `pdf-lib` topics.
- Recent user feedback: each daily project must be immediately understandable and useful.

### Beginner Steps

1. Open the GitHub Pages URL.
2. Drop PDFs into the page, or click “Choose PDF”.
3. To merge everything, select “Merge all”.
4. To keep selected pages, select “Keep these pages” and enter a range like `1-2,4`.
5. To delete pages, select “Delete these pages” and enter the pages to remove.
6. Choose normal or reverse order.
7. Click “Build preview plan”.
8. Confirm the output page order.
9. Click “Download new PDF”.

### Privacy

PDFs are not uploaded. File reading, page surgery, merging, and PDF generation happen locally in the browser. External resources are the `pdf-lib` and `three.js` CDN files, used for PDF processing and the 3D page-stack preview.

### Local Run

```powershell
python -m http.server 4177
```

Then open:

```text
http://127.0.0.1:4177/
```
