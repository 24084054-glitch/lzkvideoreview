const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 8787;
const PUBLIC_DIR = path.join(__dirname, "public");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 18 * 1024 * 1024) {
        reject(new Error("请求内容太大，请减少关键帧数量或图片质量。"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function normalizeBaseUrl(baseUrl) {
  const trimmed = (baseUrl || "").trim().replace(/\/$/, "");
  if (!trimmed) throw new Error("请先填写 API 地址。");
  if (trimmed.endsWith("/chat/completions")) {
    return trimmed.slice(0, -"/chat/completions".length);
  }
  if (trimmed.endsWith("/models")) {
    return trimmed.slice(0, -"/models".length);
  }
  return trimmed.endsWith("/v1") ? trimmed : `${trimmed}/v1`;
}

function chatUrl(baseUrl) {
  return `${normalizeBaseUrl(baseUrl)}/chat/completions`;
}

function modelsUrl(baseUrl) {
  return `${normalizeBaseUrl(baseUrl)}/models`;
}

function authHeaders(secret) {
  const key = (secret || "").trim();
  if (!key) throw new Error("请先填写 API Key 或密码。");
  return {
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

function extractModels(data) {
  const raw = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
  return raw
    .map((item) => (typeof item === "string" ? item : item.id || item.name || item.model))
    .filter(Boolean);
}

async function handleModels(req, res) {
  try {
    const payload = JSON.parse((await readBody(req)) || "{}");
    const response = await fetch(modelsUrl(payload.baseUrl), {
      method: "GET",
      headers: authHeaders(payload.secret),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || data.message || `模型列表获取失败：HTTP ${response.status}`);
    }
    const models = extractModels(data);
    if (!models.length) {
      throw new Error("接口已连通，但没有解析到模型列表。可以改用自定义模型名。");
    }
    sendJson(res, 200, { models });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "模型列表获取失败。" });
  }
}

async function handleTestModel(req, res) {
  try {
    const payload = JSON.parse((await readBody(req)) || "{}");
    const model = (payload.model || "").trim();
    if (!model) throw new Error("请先选择或填写模型名称。");

    const response = await fetch(chatUrl(payload.baseUrl), {
      method: "POST",
      headers: authHeaders(payload.secret),
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: "请只回复：连接成功" }],
        temperature: 0,
        max_tokens: 20,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error?.message || data.message || `连接测试失败：HTTP ${response.status}`);
    }
    const text = data.choices?.[0]?.message?.content || data.output_text || "";
    sendJson(res, 200, { message: text.trim() || "连接成功" });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "连接测试失败。" });
  }
}

function htmlToText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

async function handleFetchTopicDoc(req, res) {
  try {
    const payload = JSON.parse((await readBody(req)) || "{}");
    const url = (payload.url || "").trim();
    if (!/^https?:\/\//i.test(url)) throw new Error("请填写有效的飞书文档链接。");
    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 video-review-tool",
        Accept: "text/html,application/xhtml+xml,text/plain",
      },
    });
    const html = await response.text();
    if (!response.ok) throw new Error(`飞书链接读取失败：HTTP ${response.status}`);
    const text = htmlToText(html).slice(0, 12000);
    if (text.length < 80) {
      throw new Error("没有解析到足够内容。如果文档需要登录，请把选题内容粘贴到备用文本框。");
    }
    sendJson(res, 200, { text });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "飞书文档解析失败。" });
  }
}

function buildPrompt(payload) {
  return `你是一个短视频运营老师，请根据视频关键帧、基础信息、选题文档和课程标准，自动识别问题，并生成一段给学生的口语化反馈。

最终只输出一段话，不要标题、表格、列表或 JSON。

称呼规则：
- 如果有 studentShortName，就直接用这个称呼学生，不要加“同学”也不要输出全名。
- 如果没有称呼，就不要硬编称呼。

需要内部判断：
- 严格读取 criteria 数组。每一项都有 name 和 expected。
- expected 为 "present" 表示这个项目出现/存在才是正确的；如果没有出现，要作为问题提醒。
- expected 为 "absent" 表示这个项目不出现/不存在才是正确的；如果出现了，要作为问题提醒。
- 不能把标准说反。例如“前三秒存在 Hook”的 expected 是 present，就代表有 Hook 是对的，不是问题。
- 视频格式和节奏：比例是否 9:16，整体时长是否在 15-30 秒内。无论具体时长是多少，反馈里都要自然强调“时长最好控制在 15-30 秒”。
- 画面：如果能明显判断清晰度再说清晰度；如果看不出来，不要提清晰度。
- 语言：如果 criteria 里要求“不出现中文”，且画面出现中文、中文标点或中文界面，要说直接替换成纯英文；如果是软件本身界面中文，可以提醒在手机的地区和语言里切换到英语。
- PicWizAI 标识：如果 criteria 里要求出现“PicWizAI/picwizai”，有就可以说这个点是可以的、挺好的；没有就提醒需要加上。
- 选题：可以判断是否属于用户选择的大类和选题文档里的方向，但最终反馈不要提“选题文档”这四个字。
- 音乐：如果关键帧不能明确识别音乐，就不要提音乐问题，也不要说自己识别不出来。只有当画面里明确出现音乐名称或音乐使用问题时，才可以自然提一句。

输出语气：
- 开头要自然夸，不要写“首先必须夸你”这种尴尬表达，也不要过度热情。
- 可以类似：“可以的，${payload.studentShortName || ""}，这个大方向和节奏感整体是不错的。”、“${payload.studentShortName || ""}，这条整体形式是可以的，选题方向也没有跑偏。”
- 不要说“完全符合”，只说“是符合的”“这个是可以的”。
- 先说符合的地方，再自然说修改点。
- 最后加一句安慰和收尾，例如“把上面几个点改好就可以了，整体还是很不错的。”
- 口语化、有活人感，180-360 字。
- 如果 styleGuide 里有额外风格要求，优先遵守，但不能违背上述评判标准。

本次视频数据：
${JSON.stringify(payload, null, 2)}

请直接输出最终给学生的一段反馈。`;
}

async function callModel(payload) {
  const config = payload.apiConfig || {};
  const model = (config.model || "").trim();
  if (!model) throw new Error("请先选择或填写模型名称。");

  const content = [{ type: "text", text: buildPrompt(payload) }];
  for (const frame of payload.frames || []) {
    if (frame.dataUrl) content.push({ type: "image_url", image_url: { url: frame.dataUrl } });
  }

  const response = await fetch(chatUrl(config.baseUrl), {
    method: "POST",
    headers: authHeaders(config.secret),
    body: JSON.stringify({
      model,
      messages: [{ role: "user", content }],
      temperature: 0.75,
    }),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error?.message || data.message || `模型接口调用失败：HTTP ${response.status}`);
  }
  const text = data.choices?.[0]?.message?.content || data.output_text || "";
  if (!text.trim()) throw new Error("模型没有返回可用内容，请检查模型是否支持图片输入。");
  return text.trim();
}

async function handleAnalyze(req, res) {
  try {
    const payload = JSON.parse((await readBody(req)) || "{}");
    const feedback = await callModel(payload);
    sendJson(res, 200, { feedback });
  } catch (error) {
    sendJson(res, 500, { error: error.message || "生成失败，请稍后重试。" });
  }
}

function serveStatic(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  const filePath = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/api/models") return handleModels(req, res);
  if (req.method === "POST" && req.url === "/api/test-model") return handleTestModel(req, res);
  if (req.method === "POST" && req.url === "/api/analyze") return handleAnalyze(req, res);
  if (req.method === "POST" && req.url === "/api/fetch-topic-doc") return handleFetchTopicDoc(req, res);
  if (req.method === "GET") return serveStatic(req, res);
  res.writeHead(405);
  res.end("Method not allowed");
});

server.listen(PORT, () => {
  console.log(`Video review app is running at http://localhost:${PORT}`);
});