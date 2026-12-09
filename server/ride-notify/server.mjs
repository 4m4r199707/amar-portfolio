// Ride-invite endpoint for buildwithamar.com.
// POST /api/ride  {name, contact, plan, message, website}  ->  Telegram message to Amar.
//
// Zero dependencies (Node 20 has fetch). Runs in a node:20-alpine container on the VM,
// bound to 127.0.0.1:4100, behind Nginx (which also rate-limits). Nothing is stored.
//
// Secrets are read from files (mounted read-only), never from the repo:
//   /secrets/bot_token   Telegram bot token from @BotFather
//   /secrets/chat_id     Amar's Telegram chat id (where messages go)

import http from "node:http";
import { readFileSync } from "node:fs";

const PORT = 4100;
const ALLOWED_ORIGINS = new Set(["https://buildwithamar.com", "https://www.buildwithamar.com"]);
const LIMITS = { name: 80, contact: 120, plan: 160, message: 1000 };
const PER_IP_PER_HOUR = 5;

function secret(name) {
  try {
    return readFileSync(`/secrets/${name}`, "utf8").trim();
  } catch {
    return "";
  }
}

const hits = new Map(); // ip -> [timestamps]
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > PER_IP_PER_HOUR;
}

function send(res, status, body) {
  res.writeHead(status, { "content-type": "application/json", "cache-control": "no-store" });
  res.end(JSON.stringify(body));
}

function clean(v, max) {
  return String(v ?? "")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .trim()
    .slice(0, max);
}

async function readJson(req) {
  let size = 0;
  const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > 8192) throw new Error("too large");
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
}

const server = http.createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/api/ride/health") {
    return send(res, 200, { ok: true, configured: Boolean(secret("bot_token") && secret("chat_id")) });
  }
  if (req.url !== "/api/ride") return send(res, 404, { ok: false });
  if (req.method !== "POST") return send(res, 405, { ok: false });

  const origin = req.headers.origin || "";
  if (!ALLOWED_ORIGINS.has(origin)) return send(res, 403, { ok: false, error: "Bad origin" });

  const ip = String(req.headers["x-real-ip"] || req.socket.remoteAddress || "");
  if (rateLimited(ip)) return send(res, 429, { ok: false, error: "Too many requests, try again later." });

  let body;
  try {
    body = await readJson(req);
  } catch {
    return send(res, 400, { ok: false, error: "Bad request" });
  }

  // Honeypot: real people never see or fill this field. Pretend success for bots.
  if (clean(body.website, 200)) return send(res, 200, { ok: true });

  const f = {
    name: clean(body.name, LIMITS.name),
    contact: clean(body.contact, LIMITS.contact),
    plan: clean(body.plan, LIMITS.plan),
    message: clean(body.message, LIMITS.message),
  };
  if (f.name.length < 2 || f.contact.length < 3) {
    return send(res, 400, { ok: false, error: "Please add your name and a way to reach you." });
  }

  const token = secret("bot_token");
  const chatId = secret("chat_id");
  if (!token || !chatId) return send(res, 503, { ok: false, error: "Not set up yet, please try later." });

  // Plain text (no parse_mode) so nothing a visitor types can inject formatting or links.
  const text = [
    "🏍️ New ride request — buildwithamar.com",
    "",
    `Name: ${f.name}`,
    `Contact: ${f.contact}`,
    f.plan && `Ride idea: ${f.plan}`,
    f.message && `\n${f.message}`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    if (!r.ok) {
      console.error("telegram error", r.status, (await r.text()).slice(0, 200));
      return send(res, 502, { ok: false, error: "Couldn't deliver right now, please try later." });
    }
  } catch (e) {
    console.error("telegram fetch failed", e.message);
    return send(res, 502, { ok: false, error: "Couldn't deliver right now, please try later." });
  }

  console.log("ride request delivered");
  return send(res, 200, { ok: true });
});

server.listen(PORT, "0.0.0.0", () => console.log(`ride-notify listening on ${PORT}`));
