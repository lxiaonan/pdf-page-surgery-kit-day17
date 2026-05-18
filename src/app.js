const { PDFDocument, StandardFonts, rgb } = PDFLib;

const text = {
  zh: {
    brandSub: "Day17 · 本地 PDF 页面手术箱",
    navImport: "导入",
    navPlan: "手术方案",
    navExport: "导出",
    heroEyebrow: "今天做一个不上传文件的 PDF 工具",
    heroTitle: "拆页、删页、重排、合并，一个页面完成。",
    heroLead: "报销、合同、简历、扫描资料经常需要拆分和重组。这个工具用浏览器本地处理 PDF，不把隐私文件传到网站。",
    startCta: "导入 PDF",
    demoCta: "生成演示 PDF",
    statusLabel: "当前包",
    statusText: "导入 PDF 后显示总页数和输出计划。",
    dropTitle: "拖入一个或多个 PDF",
    dropText: "文件只在浏览器中读取。支持合并多个 PDF，也支持只抽取部分页。",
    pickFiles: "选择 PDF",
    visualEyebrow: "Three.js 页面堆叠预览",
    visualTitle: "左边是源 PDF，右边是输出 PDF。",
    visualText: "导入文件或修改页码范围后，3D 纸张堆会同步变化，用来快速确认输出页数是否符合预期。",
    sourceStack: "源文件页",
    outputStack: "输出页",
    filesEyebrow: "文件清单",
    clearAll: "清空",
    planEyebrow: "手术方案",
    planTitle: "用页码范围决定输出 PDF",
    applyPlan: "生成预览计划",
    modeLabel: "模式",
    modeExtract: "只保留这些页",
    modeRemove: "删除这些页",
    modeMerge: "全部合并",
    rangeLabel: "页码范围",
    orderLabel: "输出顺序",
    orderNormal: "正常顺序",
    orderReverse: "倒序",
    filenameLabel: "输出文件名",
    exportEyebrow: "输出",
    exportTitle: "生成新 PDF 和操作报告",
    exportText: "下载处理后的 PDF，同时复制一份报告，记录源文件、页码范围和输出页数。",
    downloadPdf: "下载新 PDF",
    copyReport: "复制报告",
    historyEyebrow: "本地历史",
    historyTitle: "最近 5 次 PDF 手术",
    footer: "No upload. No account. PDF pages are processed locally in this browser.",
    emptyFiles: "还没有 PDF。拖入文件或点击生成演示 PDF。",
    emptyPages: "先导入 PDF，再生成预览计划。",
    loaded: "PDF 已导入",
    demoLoaded: "演示 PDF 已生成",
    planned: "预览计划已生成",
    downloaded: "新 PDF 已下载",
    copied: "报告已复制",
    cleared: "已清空",
    noOutput: "请先生成预览计划",
    invalidRange: "页码范围无效",
    page: "页",
    output: "输出",
    historyEmpty: "暂无历史记录。",
  },
  en: {
    brandSub: "Day17 · local PDF page surgery",
    navImport: "Import",
    navPlan: "Plan",
    navExport: "Export",
    heroEyebrow: "A PDF tool that does not upload files",
    heroTitle: "Split, delete, reorder, and merge pages in one screen.",
    heroLead: "Receipts, contracts, resumes, and scanned documents often need page surgery. This tool processes PDFs locally in the browser.",
    startCta: "Import PDF",
    demoCta: "Generate demo PDF",
    statusLabel: "Current pack",
    statusText: "Import PDFs to show total pages and output plan.",
    dropTitle: "Drop one or more PDFs",
    dropText: "Files are read in this browser only. Merge multiple PDFs or extract selected pages.",
    pickFiles: "Choose PDF",
    visualEyebrow: "Three.js page stack preview",
    visualTitle: "Source PDFs on the left, output PDF on the right.",
    visualText: "After importing files or changing page ranges, the 3D paper stacks update so you can confirm the output page count quickly.",
    sourceStack: "Source pages",
    outputStack: "Output pages",
    filesEyebrow: "File list",
    clearAll: "Clear",
    planEyebrow: "Surgery plan",
    planTitle: "Use page ranges to decide the output PDF",
    applyPlan: "Build preview plan",
    modeLabel: "Mode",
    modeExtract: "Keep these pages",
    modeRemove: "Delete these pages",
    modeMerge: "Merge all",
    rangeLabel: "Page ranges",
    orderLabel: "Output order",
    orderNormal: "Normal order",
    orderReverse: "Reverse",
    filenameLabel: "Output filename",
    exportEyebrow: "Export",
    exportTitle: "Generate a new PDF and operation report",
    exportText: "Download the processed PDF and copy a report with source files, ranges, and output page count.",
    downloadPdf: "Download new PDF",
    copyReport: "Copy report",
    historyEyebrow: "Local history",
    historyTitle: "Latest 5 PDF surgeries",
    footer: "No upload. No account. PDF pages are processed locally in this browser.",
    emptyFiles: "No PDFs yet. Drop files or generate a demo PDF.",
    emptyPages: "Import PDFs, then build a preview plan.",
    loaded: "PDF imported",
    demoLoaded: "Demo PDF generated",
    planned: "Preview plan generated",
    downloaded: "New PDF downloaded",
    copied: "Report copied",
    cleared: "Cleared",
    noOutput: "Build a preview plan first",
    invalidRange: "Invalid page range",
    page: "page",
    output: "Output",
    historyEmpty: "No history yet.",
  },
};

let lang = localStorage.getItem("pdf-surgery-lang") || "zh";
let files = [];
let plan = [];
let outputBytes = null;
let threeView = null;

const controls = {
  mode: document.querySelector("#mode"),
  ranges: document.querySelector("#ranges"),
  order: document.querySelector("#order"),
  outputName: document.querySelector("#outputName"),
};

init();

function init() {
  initThreePreview();
  renderLanguage();
  bindEvents();
  renderFiles();
  renderPlan();
  renderSummary();
  renderHistory();
}

function bindEvents() {
  document.querySelector("#langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    localStorage.setItem("pdf-surgery-lang", lang);
    renderLanguage();
    renderFiles();
    renderPlan();
    renderSummary();
    renderHistory();
  });
  document.querySelector("#pickFiles").addEventListener("click", () => document.querySelector("#fileInput").click());
  document.querySelector("#fileInput").addEventListener("change", (event) => addFiles(event.target.files));
  document.querySelector("#loadDemo").addEventListener("click", loadDemo);
  document.querySelector("#applyPlan").addEventListener("click", buildOutput);
  document.querySelector("#downloadPdf").addEventListener("click", downloadPdf);
  document.querySelector("#copyReport").addEventListener("click", copyReport);
  document.querySelector("#clearAll").addEventListener("click", clearAll);

  const drop = document.querySelector(".drop-zone");
  ["dragenter", "dragover"].forEach((name) => {
    drop.addEventListener(name, (event) => {
      event.preventDefault();
      drop.classList.add("is-over");
    });
  });
  ["dragleave", "drop"].forEach((name) => {
    drop.addEventListener(name, (event) => {
      event.preventDefault();
      drop.classList.remove("is-over");
    });
  });
  drop.addEventListener("drop", (event) => addFiles(event.dataTransfer.files));
  Object.values(controls).forEach((control) => control.addEventListener("change", invalidateOutput));
}

function renderLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.querySelector("#langToggle").textContent = lang === "zh" ? "EN" : "中";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("option[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
}

async function addFiles(fileList) {
  const pdfs = Array.from(fileList || []).filter((file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf"));
  for (const file of pdfs) {
    const bytes = await file.arrayBuffer();
    const doc = await PDFDocument.load(bytes);
    files.push({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      bytes,
      pageCount: doc.getPageCount(),
    });
  }
  invalidateOutput();
  renderFiles();
  renderPlan();
  renderSummary();
  if (pdfs.length) toast(t("loaded"));
}

async function loadDemo() {
  const demoFiles = [];
  demoFiles.push(await makeDemoPdf("invoice-demo.pdf", 4, ["Invoice", "Receipt", "Travel", "Summary"]));
  demoFiles.push(await makeDemoPdf("contract-demo.pdf", 3, ["Cover", "Terms", "Signature"]));
  await addFiles(demoFiles);
  toast(t("demoLoaded"));
}

async function makeDemoPdf(name, pages, labels) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.HelveticaBold);
  for (let i = 0; i < pages; i += 1) {
    const page = doc.addPage([595, 842]);
    const { width, height } = page.getSize();
    page.drawRectangle({ x: 42, y: 42, width: width - 84, height: height - 84, borderColor: rgb(0.75, 0.18, 0.15), borderWidth: 3 });
    page.drawText(labels[i] || `Page ${i + 1}`, { x: 72, y: height - 140, size: 42, font, color: rgb(0.12, 0.1, 0.08) });
    page.drawText(`Demo PDF · ${name} · page ${i + 1}`, { x: 72, y: 120, size: 18, font, color: rgb(0.22, 0.28, 0.55) });
  }
  const bytes = await doc.save();
  return new File([bytes], name, { type: "application/pdf" });
}

function invalidateOutput() {
  outputBytes = null;
  plan = [];
  document.querySelector("#downloadPdf").disabled = true;
  renderPlan();
  renderSummary();
  updateThreePreview();
}

async function buildOutput() {
  if (!files.length) return;
  const selected = buildPlan();
  if (!selected.length) {
    toast(t("invalidRange"));
    return;
  }

  const output = await PDFDocument.create();
  for (const item of selected) {
    const source = files.find((file) => file.id === item.fileId);
    const sourceDoc = await PDFDocument.load(source.bytes);
    const [page] = await output.copyPages(sourceDoc, [item.pageIndex]);
    output.addPage(page);
  }
  outputBytes = await output.save();
  plan = selected;
  document.querySelector("#downloadPdf").disabled = false;
  saveHistory();
  renderPlan();
  renderSummary();
  renderHistory();
  updateThreePreview();
  toast(t("planned"));
}

function buildPlan() {
  const allPages = [];
  files.forEach((file) => {
    for (let index = 0; index < file.pageCount; index += 1) {
      allPages.push({ fileId: file.id, fileName: file.name, pageIndex: index, pageNumber: index + 1 });
    }
  });

  let selected = allPages;
  if (controls.mode.value !== "merge") {
    const wanted = parseRanges(controls.ranges.value, allPages.length);
    if (!wanted.size) return [];
    selected = controls.mode.value === "extract"
      ? allPages.filter((_, index) => wanted.has(index + 1))
      : allPages.filter((_, index) => !wanted.has(index + 1));
  }
  if (controls.order.value === "reverse") selected = [...selected].reverse();
  return selected;
}

function parseRanges(value, max) {
  const result = new Set();
  for (const part of String(value || "").split(",")) {
    const clean = part.trim();
    if (!clean) continue;
    if (clean.includes("-")) {
      const [startRaw, endRaw] = clean.split("-");
      const start = Number(startRaw);
      const end = Number(endRaw);
      if (!Number.isInteger(start) || !Number.isInteger(end)) continue;
      for (let page = Math.max(1, start); page <= Math.min(max, end); page += 1) result.add(page);
    } else {
      const page = Number(clean);
      if (Number.isInteger(page) && page >= 1 && page <= max) result.add(page);
    }
  }
  return result;
}

function renderFiles() {
  document.querySelector("#fileList").innerHTML = files.length
    ? files.map((file) => `<article class="file-card"><strong>${escapeHtml(file.name)}</strong><small>${file.pageCount} ${t("page")} · ${formatBytes(file.size)}</small></article>`).join("")
    : `<div class="empty">${t("emptyFiles")}</div>`;
}

function renderPlan() {
  const source = plan.length ? plan : buildPlan();
  document.querySelector("#pageStrip").innerHTML = source.length
    ? source.map((item, index) => `<article class="page-chip"><strong>${index + 1}</strong><small>${escapeHtml(item.fileName)}</small><span>${t("page")} ${item.pageNumber}</span></article>`).join("")
    : `<div class="empty">${t("emptyPages")}</div>`;
}

function renderSummary() {
  const totalPages = files.reduce((sum, file) => sum + file.pageCount, 0);
  const outputPages = plan.length || buildPlan().length;
  document.querySelector("#pageCount").textContent = outputPages || totalPages;
  document.querySelector("#statusText").textContent = files.length
    ? `${files.length} PDF · ${totalPages} source pages · ${outputPages || 0} output pages`
    : t("statusText");
  updateThreePreview();
}

function downloadPdf() {
  if (!outputBytes) {
    toast(t("noOutput"));
    return;
  }
  downloadBlob(new Blob([outputBytes], { type: "application/pdf" }), normalizePdfName(controls.outputName.value));
  toast(t("downloaded"));
}

async function copyReport() {
  await navigator.clipboard.writeText(buildReport());
  toast(t("copied"));
}

function buildReport() {
  const totalPages = files.reduce((sum, file) => sum + file.pageCount, 0);
  return [
    "# PDF Page Surgery Report",
    "",
    `- Time: ${new Date().toLocaleString()}`,
    `- Mode: ${controls.mode.value}`,
    `- Range: ${controls.ranges.value}`,
    `- Order: ${controls.order.value}`,
    `- Source files: ${files.length}`,
    `- Source pages: ${totalPages}`,
    `- Output pages: ${plan.length || buildPlan().length}`,
    `- Output file: ${normalizePdfName(controls.outputName.value)}`,
    "",
    "## Sources",
    ...files.map((file) => `- ${file.name}: ${file.pageCount} pages, ${formatBytes(file.size)}`),
  ].join("\n");
}

function saveHistory() {
  const history = getHistory();
  history.unshift({
    time: new Date().toLocaleString(),
    files: files.length,
    pages: plan.length,
    mode: controls.mode.value,
  });
  localStorage.setItem("pdf-surgery-history", JSON.stringify(history.slice(0, 5)));
}

function renderHistory() {
  const history = getHistory();
  document.querySelector("#historyList").innerHTML = history.length
    ? history.map((item) => `<article class="history-card"><strong>${item.pages} pages · ${item.mode}</strong><small>${escapeHtml(item.time)}</small><p>${item.files} PDFs</p></article>`).join("")
    : `<div class="empty">${t("historyEmpty")}</div>`;
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem("pdf-surgery-history") || "[]");
  } catch {
    return [];
  }
}

function clearAll() {
  files = [];
  plan = [];
  outputBytes = null;
  document.querySelector("#downloadPdf").disabled = true;
  renderFiles();
  renderPlan();
  renderSummary();
  updateThreePreview();
  toast(t("cleared"));
}

function initThreePreview() {
  const stage = document.querySelector("#threeStage");
  if (!stage || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 4.8, 9.2);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  stage.appendChild(renderer.domElement);

  const key = new THREE.DirectionalLight(0xfff0d5, 2.8);
  key.position.set(3, 5, 4);
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xffe4c4, 1.4));

  const grid = new THREE.GridHelper(8, 8, 0x8b5a4f, 0x5d362f);
  grid.position.y = -1.35;
  scene.add(grid);

  threeView = {
    stage,
    scene,
    camera,
    renderer,
    sourceGroup: new THREE.Group(),
    outputGroup: new THREE.Group(),
    labels: [],
    rotation: 0,
  };
  threeView.sourceGroup.position.x = -1.9;
  threeView.outputGroup.position.x = 1.9;
  scene.add(threeView.sourceGroup, threeView.outputGroup);

  resizeThree();
  window.addEventListener("resize", resizeThree);
  updateThreePreview();
  animateThree();
}

function resizeThree() {
  if (!threeView) return;
  const rect = threeView.stage.getBoundingClientRect();
  const width = Math.max(1, Math.floor(rect.width));
  const height = Math.max(240, Math.floor(rect.height));
  threeView.camera.aspect = width / height;
  threeView.camera.updateProjectionMatrix();
  threeView.renderer.setSize(width, height, false);
}

function animateThree() {
  if (!threeView) return;
  threeView.rotation += 0.004;
  threeView.sourceGroup.rotation.y = -0.42 + Math.sin(threeView.rotation) * 0.035;
  threeView.outputGroup.rotation.y = 0.42 - Math.sin(threeView.rotation) * 0.035;
  threeView.renderer.render(threeView.scene, threeView.camera);
  requestAnimationFrame(animateThree);
}

function updateThreePreview() {
  if (!threeView) return;
  const totalPages = files.reduce((sum, file) => sum + file.pageCount, 0);
  const outputPages = plan.length || buildPlan().length;
  rebuildStack(threeView.sourceGroup, totalPages || 3, 0x3156c9, "source");
  rebuildStack(threeView.outputGroup, outputPages || 1, 0xc4362d, "output");
}

function rebuildStack(group, pageCount, color, labelPrefix) {
  group.clear();
  const visible = Math.min(Math.max(pageCount, 1), 24);
  const geometry = new THREE.BoxGeometry(1.35, 0.035, 1.9);
  const edgeGeometry = new THREE.EdgesGeometry(geometry);
  for (let index = 0; index < visible; index += 1) {
    const material = new THREE.MeshStandardMaterial({
      color: index === visible - 1 ? color : 0xfff8ee,
      roughness: 0.72,
      metalness: 0.02,
    });
    const page = new THREE.Mesh(geometry, material);
    page.position.y = index * 0.048 - 0.7;
    page.position.x = (index % 4) * 0.012;
    page.position.z = (index % 3) * -0.012;
    page.rotation.z = (index % 2 ? 1 : -1) * 0.018;
    group.add(page);

    const edges = new THREE.LineSegments(edgeGeometry, new THREE.LineBasicMaterial({ color: 0x4f2c26, transparent: true, opacity: 0.22 }));
    edges.position.copy(page.position);
    edges.rotation.copy(page.rotation);
    group.add(edges);
  }

  const label = makeTextSprite(`${labelPrefix === "source" ? "SOURCE" : "OUTPUT"} · ${pageCount}`);
  label.position.set(0, visible * 0.052 - 0.28, 1.22);
  group.add(label);
}

function makeTextSprite(value) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 244, 224, 0.94)";
  ctx.strokeStyle = "rgba(21, 17, 13, 0.18)";
  roundRect(ctx, 42, 30, 428, 68, 28);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#15110d";
  ctx.font = "700 34px Aptos, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(value, 256, 75);
  const texture = new THREE.CanvasTexture(canvas);
  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(2.8, 0.7, 1);
  return sprite;
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function normalizePdfName(value) {
  const name = String(value || "pdf-surgery-output.pdf").trim();
  return name.toLowerCase().endsWith(".pdf") ? name : `${name}.pdf`;
}

function formatBytes(value) {
  if (!value) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  let size = value;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(size >= 10 || unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function toast(message) {
  const node = document.querySelector("#toast");
  node.textContent = message;
  node.classList.add("is-visible");
  window.clearTimeout(toast.timer);
  toast.timer = window.setTimeout(() => node.classList.remove("is-visible"), 1800);
}

function t(key) {
  return text[lang][key] || key;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
