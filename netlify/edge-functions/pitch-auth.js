// Password gate for the sales pitch deck (/pitch, src/pitch.njk). Runs on Netlify's edge before the page is served,
// so the deck's HTML never reaches anyone without the password. The password is the PITCH_PASSWORD environment
// variable (Netlify: Site configuration > Environment variables, scoped to Functions). A correct password sets an
// HttpOnly cookie holding an HMAC of the password, good for 30 days; changing the password signs everyone out.
// /pitch/logout clears the cookie.

const COOKIE = "mc_pitch";
const MAX_AGE = 60 * 60 * 24 * 30;

async function token(password) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode("made-clear-pitch-v1"));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

// Constant-time comparison of two equal-length hex strings
function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function readCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return "";
}

const PRIVATE = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store", "Referrer-Policy": "same-origin" };

function page(body, status = 200, extra = {}) {
  return new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Pitch | Made Clear</title><link href="/images/favicon.png" rel="icon" type="image/png"><style>
@font-face{font-family:Borna;src:url(/fonts/Borna-Regular.woff2) format("woff2");font-weight:400}
@font-face{font-family:Borna;src:url(/fonts/Borna-Bold.woff2) format("woff2");font-weight:700}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#fff;font:400 1rem/1.5 Borna,"Helvetica Neue",Arial,sans-serif;padding:1.5rem}
main{width:100%;max-width:24rem}h1{font-size:1.6rem;margin:0 0 .5rem}h1 span{background:#ff0;color:#000;padding:0 .2em}p{color:#bbb;margin:0 0 1.5rem}
label{display:block;font-weight:700;margin-bottom:.4rem}input{width:100%;padding:.8rem 1rem;border:1px solid #555;border-radius:6px;background:#111;color:#fff;font:inherit}
input:focus{outline:2px solid #ff0;outline-offset:2px}button{margin-top:1rem;width:100%;padding:.85rem 1rem;border:1px solid #ff0;border-radius:6px;background:#ff0;color:#000;font:700 1rem Borna,sans-serif;cursor:pointer}
button:hover{background:#fff;border-color:#fff}.err{color:#ff0;margin:0 0 1rem}</style></head><body><main>${body}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", ...PRIVATE, ...extra } });
}

const form = (error) => `<h1>Made Clear <span>pitch</span></h1><p>This deck is for the Made Clear team. Enter the password to open it.</p>
${error ? `<p class="err" role="alert">${error}</p>` : ""}<form method="post" action="/pitch/"><label for="pw">Password</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required autofocus><button type="submit">Open the pitch</button></form>`;

export default async (req, context) => {
  const password = Netlify.env.get("PITCH_PASSWORD");
  if (!password) return page(`<h1>Made Clear <span>pitch</span></h1><p>The pitch password hasn't been set up yet. Add PITCH_PASSWORD in Netlify's environment variables and redeploy.</p>`, 503);

  const url = new URL(req.url);
  const expected = await token(password);
  const cookieBase = `${COOKIE}=; Path=/pitch; HttpOnly; Secure; SameSite=Lax`;

  if (url.pathname.replace(/\/+$/, "") === "/pitch/logout") {
    return new Response(null, { status: 303, headers: { Location: "/pitch/", "Set-Cookie": `${cookieBase}; Max-Age=0`, ...PRIVATE } });
  }

  if (req.method === "POST") {
    const data = await req.formData().catch(() => null);
    const given = String((data && data.get("password")) || "");
    if (given && same(await token(given), expected)) {
      return new Response(null, { status: 303, headers: { Location: "/pitch/", "Set-Cookie": `${COOKIE}=${expected}; Path=/pitch; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE}`, ...PRIVATE } });
    }
    // Slow down guessing a little
    await new Promise((r) => setTimeout(r, 800));
    return page(form("That password isn't right."), 401);
  }

  if (!same(readCookie(req, COOKIE), expected)) return page(form(""), 401);

  const res = await context.next();
  const out = new Response(res.body, res);
  for (const [k, v] of Object.entries(PRIVATE)) out.headers.set(k, v);
  return out;
};

export const config = { path: ["/pitch", "/pitch/*"] };
