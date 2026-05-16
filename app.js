:root {
  color-scheme: light;
  --bg: #f5f3ee;
  --panel: #ffffff;
  --ink: #1d2228;
  --muted: #67707c;
  --line: #ded9cf;
  --accent: #176b63;
  --accent-dark: #0e4944;
  --warn: #b35c21;
  --soft: #edf6f2;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: "Microsoft YaHei", "PingFang SC", system-ui, sans-serif;
}

.app-shell {
  min-height: 100vh;
  padding: 28px;
}

.workspace {
  display: grid;
  grid-template-columns: minmax(360px, 520px) minmax(420px, 1fr);
  gap: 18px;
  max-width: 1280px;
  margin: 0 auto;
}

.panel {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 22px;
  box-shadow: 0 18px 50px rgba(31, 35, 40, 0.08);
}

.section-header p {
  margin: 0 0 8px;
  color: var(--accent);
  font-size: 14px;
  font-weight: 700;
}

.section-header h1 {
  margin: 0 0 22px;
  font-size: 32px;
  letter-spacing: 0;
}

.upload-box {
  display: grid;
  place-items: center;
  min-height: 170px;
  padding: 22px;
  border: 1px dashed #9aa59f;
  border-radius: 8px;
  background: var(--soft);
  text-align: center;
  cursor: pointer;
}

.upload-box input {
  display: none;
}

.upload-icon {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 10px;
  border-radius: 50%;
  background: var(--accent);
  color: white;
  font-size: 26px;
}

.upload-box strong {
  font-size: 18px;
}

.upload-box small {
  max-width: 320px;
  margin-top: 8px;
  color: var(--muted);
  line-height: 1.5;
}

.video-preview {
  display: none;
  width: 100%;
  max-height: 360px;
  margin: 18px 0;
  border-radius: 8px;
  background: #111;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 18px;
}

label {
  display: grid;
  gap: 8px;
  color: #2c343c;
  font-size: 14px;
  font-weight: 700;
}

label:has(textarea),
label:has(input[type="text"]) {
  align-content: start;
}

textarea,
select,
input[type="text"],
input[type="password"] {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 11px 12px;
  color: var(--ink);
  font: inherit;
  font-weight: 400;
  resize: vertical;
}

select {
  min-height: 43px;
  background: #fff;
}

.hidden {
  display: none;
}

textarea:focus,
select:focus,
input[type="text"]:focus,
input[type="password"]:focus {
  border-color: var(--accent);
  outline: 3px solid rgba(23, 107, 99, 0.14);
}

.hint {
  margin: -2px 0 18px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.5;
}

.config-box {
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.config-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin: 14px 0 4px;
}

.config-actions button {
  min-height: 40px;
  padding: 0 14px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: #fff;
  color: var(--accent);
  cursor: pointer;
  font: inherit;
  font-weight: 800;
}

.config-actions button:hover {
  background: var(--soft);
}

.config-actions button:disabled {
  opacity: 0.55;
  cursor: wait;
}

#configStatus {
  color: var(--warn);
  font-size: 13px;
  font-weight: 700;
}

#configStatus.ok {
  color: var(--accent);
}

.auto-panel {
  margin: 16px 0;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.topic-doc {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 10px;
  align-items: end;
  margin: 16px 0 12px;
}

.topic-doc button {
  min-height: 43px;
  padding: 0 16px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: #fff;
  color: var(--accent);
  cursor: pointer;
  font: inherit;
  font-weight: 800;
}

.topic-doc button:hover {
  background: var(--soft);
}

.topic-doc button:disabled {
  opacity: 0.55;
  cursor: wait;
}

.auto-panel h2 {
  margin: 0 0 12px;
  font-size: 16px;
}

.auto-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.auto-grid span {
  min-height: 38px;
  padding: 9px 10px;
  border: 1px solid #d7eee5;
  border-radius: 8px;
  background: var(--soft);
  color: #28413d;
  font-size: 13px;
  line-height: 1.35;
}

.criteria-panel {
  margin: 16px 0;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.criteria-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 12px;
}

.criteria-head h2 {
  margin: 0;
  font-size: 16px;
}

.criteria-head button,
.remove-criterion {
  min-height: 36px;
  padding: 0 12px;
  border: 1px solid var(--accent);
  border-radius: 8px;
  background: #fff;
  color: var(--accent);
  cursor: pointer;
  font: inherit;
  font-weight: 800;
}

.criteria-list {
  display: grid;
  gap: 9px;
}

.criterion-row {
  display: grid;
  grid-template-columns: minmax(160px, 1fr) minmax(190px, 220px) auto;
  gap: 8px;
  align-items: center;
}

.remove-criterion {
  border-color: #d6b7a8;
  color: var(--warn);
}

.checks {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 16px 0;
}

.checks label {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-weight: 500;
  line-height: 1.35;
}

.checks input {
  width: 18px;
  height: 18px;
  margin-right: 8px;
  accent-color: var(--accent);
}

.primary-btn,
.feedback-head button {
  border: 0;
  border-radius: 8px;
  color: #fff;
  background: var(--accent);
  cursor: pointer;
  font: inherit;
  font-weight: 800;
}

.primary-btn {
  width: 100%;
  min-height: 48px;
  margin-top: 16px;
}

.primary-btn:hover,
.feedback-head button:hover {
  background: var(--accent-dark);
}

.primary-btn:disabled {
  opacity: 0.58;
  cursor: wait;
}

.result-panel {
  display: grid;
  align-content: start;
  gap: 18px;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.metrics div {
  min-height: 84px;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.metrics span {
  display: block;
  color: var(--muted);
  font-size: 13px;
}

.metrics strong {
  display: block;
  margin-top: 10px;
  font-size: 20px;
}

.frames {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.frame-card {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.frame-card img {
  display: block;
  width: 100%;
  aspect-ratio: 9 / 16;
  object-fit: cover;
  background: #222;
}

.frame-card span {
  display: block;
  padding: 7px 8px;
  color: var(--muted);
  font-size: 12px;
}

.feedback-box {
  min-height: 300px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fbfaf7;
}

.feedback-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}

.feedback-head h2 {
  margin: 0;
  font-size: 20px;
}

.feedback-head button {
  min-width: 72px;
  min-height: 36px;
}

.feedback-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

#feedbackText {
  margin: 0;
  color: #2f363d;
  font-size: 18px;
  line-height: 1.9;
  white-space: pre-wrap;
}

@media (max-width: 980px) {
  .app-shell {
    padding: 16px;
  }

  .workspace {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 620px) {
  .form-grid,
  .checks,
  .auto-grid,
  .criterion-row,
  .topic-doc,
  .metrics,
  .frames {
    grid-template-columns: 1fr;
  }

  .section-header h1 {
    font-size: 26px;
  }
}

```

## public/app.js

```js
const els = {
  apiBaseUrl: document.querySelector("#apiBaseUrl"),
  apiSecret: document.querySelector("#apiSecret"),
  saveConfigBtn: document.querySelector("#saveConfigBtn"),
  testModelBtn: document.querySelector("#testModelBtn"),
  configStatus: document.querySelector("#configStatus"),
  modelSelect: document.querySelector("#modelSelect"),
  customModel: document.querySelector("#customModel"),
  videoInput: document.querySelector("#videoInput"),
  videoPreview: document.querySelector("#videoPreview"),
  durationValue: document.querySelector("#durationValue"),
  ratioValue: document.querySelector("#ratioValue"),
  qualityValue: document.querySelector("#qualityValue"),
  frames: document.querySelector("#frames"),
  analyzeBtn: document.querySelector("#analyzeBtn"),
  feedbackText: document.querySelector("#feedbackText"),
  copyBtn: document.querySelector("#copyBtn"),
  copyHtmlBtn: document.querySelector("#copyHtmlBtn"),
  studentName: document.querySelector("#studentName"),
  topicCategory: document.querySelector("#topicCategory"),
  customTopicWrap: document.querySelector("#customTopicWrap"),
  customTopicCategory: document.querySelector("#customTopicCategory"),
  feishuUrl: document.querySelector("#feishuUrl"),
  fetchDocBtn: document.querySelector("#fetchDocBtn"),
  topicDocText: document.querySelector("#topicDocText"),
  criteriaList: document.querySelector("#criteriaList"),
  addCriterionBtn: document.querySelector("#addCriterionBtn"),
  criterionTemplate: document.querySelector("#criterionTemplate"),
  styleGuide: document.querySelector("#styleGuide"),
  notes: document.querySelector("#notes"),
};

let currentVideoUrl = null;
let framePayload = [];
let videoMeta = null;
let apiReady = localStorage.getItem("api_ready") === "true";

const defaultCriteria = [
  { name: "状态栏已经裁切干净", expected: "present" },
  { name: "前三秒存在 Hook", expected: "present" },
  { name: "Hook 有文字", expected: "present" },
  { name: "Hook 超过 5 秒", expected: "absent" },
  { name: "画面出现中文、中文标点或中文界面", expected: "absent" },
  { name: "画面出现 PicWizAI 或 picwizai 文字", expected: "present" },
  { name: "选题符合当前下发方向", expected: "present" },
];

function saveSetting(key, value) {
  localStorage.setItem(key, value.trim());
}

function setStatus(text, ok = false) {
  els.configStatus.textContent = text;
  els.configStatus.classList.toggle("ok", ok);
}

function renderModels(models, selected = "") {
  els.modelSelect.innerHTML = "";
  if (!models.length) {
    els.modelSelect.innerHTML = '<option value="">没有模型列表，请填自定义模型</option>';
    return;
  }
  for (const model of models) {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    option.selected = model === selected;
    els.modelSelect.appendChild(option);
  }
}

function addCriterion(item = { name: "", expected: "present" }) {
  const row = els.criterionTemplate.content.firstElementChild.cloneNode(true);
  row.querySelector(".criterion-name").value = item.name;
  row.querySelector(".criterion-expected").value = item.expected;
  row.querySelector(".remove-criterion").addEventListener("click", () => {
    row.remove();
    saveCriteria();
  });
  row.querySelector(".criterion-name").addEventListener("input", saveCriteria);
  row.querySelector(".criterion-expected").addEventListener("change", saveCriteria);
  els.criteriaList.appendChild(row);
}

function getCriteria() {
  return [...els.criteriaList.querySelectorAll(".criterion-row")]
    .map((row) => ({
      name: row.querySelector(".criterion-name").value.trim(),
      expected: row.querySelector(".criterion-expected").value,
    }))
    .filter((item) => item.name);
}

function saveCriteria() {
  localStorage.setItem("review_criteria", JSON.stringify(getCriteria()));
}

function loadCriteria() {
  const saved = JSON.parse(localStorage.getItem("review_criteria") || "null");
  const items = Array.isArray(saved) && saved.length ? saved : defaultCriteria;
  els.criteriaList.innerHTML = "";
  items.forEach(addCriterion);
}

function loadSettings() {
  els.apiBaseUrl.value = localStorage.getItem("api_base_url") || "";
  els.apiSecret.value = localStorage.getItem("api_secret") || "";
  els.customModel.value = localStorage.getItem("custom_model") || "";
  els.feishuUrl.value = localStorage.getItem("feishu_url") || "";
  els.topicDocText.value = localStorage.getItem("topic_doc_text") || "";
  els.styleGuide.value = localStorage.getItem("style_guide") || "";
  const models = JSON.parse(localStorage.getItem("api_models") || "[]");
  renderModels(models, localStorage.getItem("selected_model") || "");
  setStatus(apiReady ? "已保存，可测试连接" : "还未测试", apiReady);
  loadCriteria();
}

function getModelName() {
  return els.customModel.value.trim() || els.modelSelect.value.trim();
}

function getTopicCategory() {
  return els.topicCategory.value === "custom" ? els.customTopicCategory.value.trim() : els.topicCategory.value;
}

function getStudentShortName() {
  const name = els.studentName.value.trim().replace(/同学$/u, "");
  if (!name) return "";
  return name.length <= 2 ? name : name.slice(-2);
}

function getApiConfig() {
  return {
    baseUrl: els.apiBaseUrl.value.trim(),
    secret: els.apiSecret.value.trim(),
    model: getModelName(),
  };
}

function validateConfig(requireModel = false) {
  if (!els.apiBaseUrl.value.trim()) throw new Error("请先填写 API 地址。");
  if (!els.apiSecret.value.trim()) throw new Error("请先填写 API Key 或密码。");
  if (requireModel && !getModelName()) throw new Error("请先选择模型，或填写自定义模型名。");
}

async function saveAndFetchModels() {
  try {
    validateConfig(false);
    saveSetting("api_base_url", els.apiBaseUrl.value);
    saveSetting("api_secret", els.apiSecret.value);
    apiReady = false;
    localStorage.setItem("api_ready", "false");
    setStatus("正在获取模型列表...");
    els.saveConfigBtn.disabled = true;
    const response = await fetch("/api/models", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(getApiConfig()),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "模型列表获取失败");
    localStorage.setItem("api_models", JSON.stringify(data.models));
    renderModels(data.models, data.models[0]);
    saveSetting("selected_model", els.modelSelect.value);
    apiReady = true;
    localStorage.setItem("api_ready", "true");
    setStatus(`已获取 ${data.models.length} 个模型`, true);
  } catch (error) {
    apiReady = false;
    localStorage.setItem("api_ready", "false");
    setStatus(error.message || "保存失败");
    els.feedbackText.textContent = `${error.message || "模型列表获取失败"} 如果供应商没有 /models 接口，可以直接填写自定义模型名，然后点“测试连接”。`;
  } finally {
    els.saveConfigBtn.disabled = false;
  }
}

async function testModelConnection() {
  try {
    validateConfig(true);
    saveSetting("api_base_url", els.apiBaseUrl.value);
    saveSetting("api_secret", els.apiSecret.value);
    saveSetting("custom_model", els.customModel.value);
    saveSetting("selected_model", els.modelSelect.value);
    setStatus("正在测试连接...");
    els.testModelBtn.disabled = true;
    const response = await fetch("/api/test-model", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(getApiConfig()),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "连接测试失败");
    apiReady = true;
    localStorage.setItem("api_ready", "true");
    setStatus("连接成功", true);
    els.feedbackText.textContent = `模型连接成功：${data.message || "可以开始上传视频了"}`;
  } catch (error) {
    apiReady = false;
    localStorage.setItem("api_ready", "false");
    setStatus(error.message || "连接失败");
    els.feedbackText.textContent = error.message || "连接失败，请检查 API 地址、密码和模型名。";
  } finally {
    els.testModelBtn.disabled = false;
  }
}

function toggleCustomTopic() {
  els.customTopicWrap.classList.toggle("hidden", els.topicCategory.value !== "custom");
}

function formatDuration(seconds) {
  if (!Number.isFinite(seconds)) return "-";
  return `${Math.round(seconds)} 秒`;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function formatRatio(width, height) {
  if (!width || !height) return "-";
  const divisor = gcd(width, height);
  return `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
}

function qualityLabel(width, height) {
  const shortSide = Math.min(width || 0, height || 0);
  if (shortSide >= 1080) return "高清";
  if (shortSide >= 720) return "较清晰";
  if (shortSide > 0) return "偏低";
  return "-";
}

function waitForSeek(video, time) {
  return new Promise((resolve) => {
    const onSeeked = () => {
      video.removeEventListener("seeked", onSeeked);
      resolve();
    };
    video.addEventListener("seeked", onSeeked);
    video.currentTime = Math.min(Math.max(time, 0), Math.max(video.duration - 0.1, 0));
  });
}

async function captureFrames(video) {
  const duration = video.duration || 0;
  const points = [0.5, 1.5, 3, 5, Math.min(8, duration * 0.55)].filter((time, index, arr) => {
    return time < duration && arr.indexOf(time) === index;
  });
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 420 / video.videoWidth);
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  const ctx = canvas.getContext("2d");
  framePayload = [];
  els.frames.innerHTML = "";
  for (const time of points) {
    await waitForSeek(video, time);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
    framePayload.push({ time: Number(time.toFixed(1)), dataUrl });
    const card = document.createElement("div");
    card.className = "frame-card";
    card.innerHTML = `<img alt="关键帧 ${time.toFixed(1)} 秒" src="${dataUrl}"><span>${time.toFixed(1)} 秒</span>`;
    els.frames.appendChild(card);
  }
  video.currentTime = 0;
}

function updateVideoMeta(video) {
  const width = video.videoWidth;
  const height = video.videoHeight;
  const duration = video.duration;
  const ratio = formatRatio(width, height);
  const isNineSixteen = Math.abs(width / height - 9 / 16) < 0.03;
  const isDurationOk = duration >= 15 && duration <= 30;
  videoMeta = {
    durationSeconds: Number(duration.toFixed(1)),
    width,
    height,
    ratio,
    isNineSixteen,
    isDurationOk,
    quality: qualityLabel(width, height),
  };
  els.durationValue.textContent = `${formatDuration(duration)} ${isDurationOk ? "✓" : "需调整"}`;
  els.ratioValue.textContent = `${ratio} ${isNineSixteen ? "✓" : "需改 9:16"}`;
  els.qualityValue.textContent = videoMeta.quality;
}

async function handleVideoSelected() {
  const file = els.videoInput.files && els.videoInput.files[0];
  if (!file) return;
  if (currentVideoUrl) URL.revokeObjectURL(currentVideoUrl);
  currentVideoUrl = URL.createObjectURL(file);
  els.videoPreview.src = currentVideoUrl;
  els.videoPreview.style.display = "block";
  els.feedbackText.textContent = "视频读取中，等关键帧出来后就可以自动识别。";
  els.videoPreview.onloadedmetadata = async () => {
    updateVideoMeta(els.videoPreview);
    await captureFrames(els.videoPreview);
    els.feedbackText.textContent = "视频已经读取完成，可以开始自动识别并生成点评了。";
  };
}

async function fetchTopicDoc() {
  const url = els.feishuUrl.value.trim();
  if (!url) {
    els.feedbackText.textContent = "请先粘贴飞书文档链接。";
    return;
  }
  els.fetchDocBtn.disabled = true;
  els.fetchDocBtn.textContent = "解析中...";
  try {
    const response = await fetch("/api/fetch-topic-doc", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "解析失败");
    els.topicDocText.value = data.text;
    saveSetting("topic_doc_text", data.text);
    els.feedbackText.textContent = "选题文档已经解析出来了，后面会用它判断视频选题是否符合下发内容。";
  } catch (error) {
    els.feedbackText.textContent = error.message || "飞书文档解析失败，可以把文档内容直接粘贴到文本框。";
  } finally {
    els.fetchDocBtn.disabled = false;
    els.fetchDocBtn.textContent = "解析选题文档";
  }
}

function collectPayload() {
  return {
    apiConfig: getApiConfig(),
    studentName: els.studentName.value.trim(),
    studentShortName: getStudentShortName(),
    topicCategory: getTopicCategory(),
    topicDocText: els.topicDocText.value.trim().slice(0, 12000),
    feishuUrl: els.feishuUrl.value.trim(),
    criteria: getCriteria(),
    styleGuide: els.styleGuide.value.trim(),
    videoMeta,
    notes: els.notes.value.trim(),
    frames: framePayload,
    analysisMode: "auto_detect_with_expected_state_criteria",
  };
}

async function analyzeVideo() {
  try {
    validateConfig(true);
    if (!apiReady) throw new Error("请先点击“测试连接”，确认 API 可以正常运行。");
    if (!getTopicCategory()) throw new Error("请先选择或填写选题大类。");
    if (!getCriteria().length) throw new Error("请至少保留一个自动识别项目。");
    if (!videoMeta || framePayload.length === 0) throw new Error("请先上传一个视频，等页面读取完关键帧后再生成点评。");
  } catch (error) {
    els.feedbackText.textContent = error.message;
    return;
  }
  els.analyzeBtn.disabled = true;
  els.analyzeBtn.textContent = "正在自动识别...";
  els.feedbackText.textContent = "正在按你设置的正确状态识别视频，并生成口语化点评。";
  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(collectPayload()),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "生成失败");
    els.feedbackText.textContent = data.feedback;
  } catch (error) {
    els.feedbackText.textContent = error.message || "生成失败，请检查 API 配置或稍后重试。";
  } finally {
    els.analyzeBtn.disabled = false;
    els.analyzeBtn.textContent = "自动识别并生成点评";
  }
}

async function copyFeedback() {
  const text = els.feedbackText.textContent.trim();
  if (!text) return;
  await navigator.clipboard.writeText(text);
  els.copyBtn.textContent = "已复制";
  setTimeout(() => {
    els.copyBtn.textContent = "复制文本";
  }, 1200);
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function copyFeedbackHtml() {
  const text = els.feedbackText.textContent.trim();
  if (!text) return;
  const html = `<section class="student-feedback">
  <p>${escapeHtml(text).replace(/\n+/g, "</p>\n  <p>")}</p>
</section>`;
  await navigator.clipboard.writeText(html);
  els.copyHtmlBtn.textContent = "已复制";
  setTimeout(() => {
    els.copyHtmlBtn.textContent = "复制 HTML";
  }, 1200);
}

loadSettings();
toggleCustomTopic();

els.apiBaseUrl.addEventListener("input", () => {
  saveSetting("api_base_url", els.apiBaseUrl.value);
  apiReady = false;
  localStorage.setItem("api_ready", "false");
  setStatus("配置已修改，请重新测试");
});
els.apiSecret.addEventListener("input", () => {
  saveSetting("api_secret", els.apiSecret.value);
  apiReady = false;
  localStorage.setItem("api_ready", "false");
  setStatus("配置已修改，请重新测试");
});
els.modelSelect.addEventListener("change", () => {
  saveSetting("selected_model", els.modelSelect.value);
  apiReady = false;
  localStorage.setItem("api_ready", "false");
  setStatus("模型已修改，请重新测试");
});
els.customModel.addEventListener("input", () => {
  saveSetting("custom_model", els.customModel.value);
  apiReady = false;
  localStorage.setItem("api_ready", "false");
  setStatus("模型已修改，请重新测试");
});
els.feishuUrl.addEventListener("input", () => saveSetting("feishu_url", els.feishuUrl.value));
els.topicDocText.addEventListener("input", () => saveSetting("topic_doc_text", els.topicDocText.value));
els.styleGuide.addEventListener("input", () => saveSetting("style_guide", els.styleGuide.value));
els.topicCategory.addEventListener("change", toggleCustomTopic);
els.addCriterionBtn.addEventListener("click", () => {
  addCriterion({ name: "新的检测项", expected: "present" });
  saveCriteria();
});
els.saveConfigBtn.addEventListener("click", saveAndFetchModels);
els.testModelBtn.addEventListener("click", testModelConnection);
els.videoInput.addEventListener("change", handleVideoSelected);
els.fetchDocBtn.addEventListener("click", fetchTopicDoc);
els.analyzeBtn.addEventListener("click", analyzeVideo);
els.copyBtn.addEventListener("click", copyFeedback);
els.copyHtmlBtn.addEventListener("click", copyFeedbackHtml);