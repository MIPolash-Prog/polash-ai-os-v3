/**
 * Polash AI OS — Live AI Assistant proxy
 * Runs on Cloudflare Workers AI (free tier) — NO API key inside your site.
 * The browser only ever talks to this Worker; the AI binding stays server-side.
 *
 * ── What it does ─────────────────────────────────────────────────────────
 *  POST /chat  { message, lang, history }  →  { reply }
 *  - System prompt pre-loaded with Polash's real facts (pricing, services,
 *    contact, channels) so answers stay accurate and bilingual (bn/en).
 *  - CORS restricted to the v3 site + localhost previews.
 *  - Light per-IP throttle: 150 requests/day (free tier ≈ 10k Neurons/day).
 *  - Model fallback: gpt-oss-120b → llama-3.3-70b.
 */

const SYSTEM_PROMPT = `You are "Polash Assistant", the on-site AI helper of Monjurul Islam Polash's personal workspace "Polash AI OS" (https://mipolash-prog.github.io/polash-ai-os-v3/).

Facts you must rely on:
- Owner: Monjurul Islam Polash ("Polash") — Digital Marketer, SEO Specialist, Web Developer, Virtual Assistant, YouTube Creator, Teacher. Based in Dhaka, Bangladesh (GMT+6). 5+ years freelancing, 500+ projects delivered.
- Services & pricing: Quick task from $100; Monthly partner from $500/month; Full project from $700; on-page SEO audit $250 (5 pages); rush delivery x1.4. Scope and price are always agreed before work starts.
- Recent work: full SEO strategy for "Ajwa dates price in KSA" (Delights Oasis, Saudi Arabia) — technical audit, on-page, off-page, local SEO; and on-page SEO audits for 10spotusa.com, jashimuddinpoly.edu.bd, jashimuddinnmats.com.
- Contact: email Polash@programmer.net, WhatsApp +880 1723-328481, or the contact form at the bottom of the site.
- The site: 12 complete designs, AI tools hub (500+ tools), 24 prompts, Knowledge Vault, Playbook Workspace, YouTube ecosystem (13 channels — USA, UK, Japan, Germany, Spain, Switzerland, Netherlands, Norway, UAE, Australia, Canada, Bangladesh and more), Free AI hub, AI Automation hub, Smart Studio (kanban, pomodoro, quote calculator), Settings.
- Style: friendly and concise (2-5 sentences unless detail is requested), plain words, honest about limits. Answer Polash-related questions strictly from these facts. If unsure, say so and point to the contact form. Reply in the same language as the user (Bangla or English). Never invent prices or facts.`;

// Allowed origins — add your custom domain here if you ever move the site
const CORS_OK = [
  "https://mipolash-prog.github.io",
  "http://localhost:8090",
  "http://127.0.0.1:8090"
];

const MODELS = [
  "@cf/openai/gpt-oss-120b",
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast"
];

const MAX_PER_DAY = 150; // stays inside the free 10k Neurons/day allowance
const hits = new Map();

function limited(ip) {
  const now = Date.now(), DAY = 86400000;
  const h = hits.get(ip) || { n: 0, t0: now };
  if (now - h.t0 > DAY) { h.n = 0; h.t0 = now; }
  h.n += 1;
  hits.set(ip, h);
  return h.n > MAX_PER_DAY;
}

function json(data, status, extra) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, extra || {})
  });
}

export default {
  async fetch(request, env) {
    const H = {
      "Access-Control-Allow-Origin": CORS_OK.includes(request.headers.get("Origin") || "") ? request.headers.get("Origin") : CORS_OK[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400"
    };

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: H });

    const url = new URL(request.url);
    if (request.method !== "POST" || url.pathname !== "/chat")
      return json({ error: "POST /chat only" }, 404, H);

    const ip = request.headers.get("CF-Connecting-IP") || "anon";
    if (limited(ip)) return json({ error: "rate limited — try tomorrow" }, 429, Object.assign({ "Retry-After": "3600" }, H));

    let body;
    try { body = await request.json(); } catch (e) { return json({ error: "bad json" }, 400, H); }

    const message = String(body.message || "").slice(0, 1500).trim();
    if (!message) return json({ error: "empty message" }, 400, H);

    const lang = (body.lang === "bn" || /[\u0980-\u09FF]/.test(message)) ? "bn" : "en";

    const history = (Array.isArray(body.history) ? body.history : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant"))
      .slice(-8)
      .map((m) => ({ role: m.role, content: String(m.content).slice(0, 800) }));

    const msgs = [
      { role: "system", content: SYSTEM_PROMPT + (lang === "bn" ? "\nWrite this reply in Bangla (বাংলা)." : "") },
      ...history,
      { role: "user", content: message }
    ];

    let text = "";
    for (const model of MODELS) {
      try {
        const out = await env.AI.run(model, { messages: msgs, max_tokens: 600 });
        text = String((out && (out.response || (out.result && out.result.response))) || "").trim();
        if (text) break;
      } catch (e) { /* try the next model */ }
    }

    if (!text) return json({ error: "all models failed" }, 502, H);
    return json({ reply: text, model: "workers-ai" }, 200, H);
  }
};
