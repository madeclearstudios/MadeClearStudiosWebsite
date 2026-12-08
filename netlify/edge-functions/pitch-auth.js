// Password gate for everything under /pitch: the team pitch deck (src/pitch.njk), the team's list of proposals
// (src/pitch-proposals.njk, /pitch/proposals/) and each client proposal (src/proposal.njk, /pitch/p/<slug>/).
// It runs on Netlify's edge before a page is served, so no page reaches anyone without a password.
//
// - The team password is the PITCH_PASSWORD environment variable (Netlify: Site configuration > Environment
//   variables, scope Functions). It opens everything under /pitch.
// - Each proposal has its own client password, worked out from PITCH_PASSWORD and the proposal's slug, so nothing
//   secret is stored in the (public) repository. It opens only that proposal. Signed-in team members see it on the
//   proposals list and at the top of each proposal's Contents panel; clients never do. Changing PITCH_PASSWORD changes every
//   client password and signs everyone out.
// - A proposal past its expiry date (the <meta name="proposal-expires"> its page carries) shows clients an
//   "expired" page; the team can still open it.
// Correct passwords set HttpOnly cookies (HMACs, 30 days). /pitch/logout and /pitch/p/<slug>/logout sign out.

const TEAM_COOKIE = "mc_pitch";
const MAX_AGE = 60 * 60 * 24 * 30;
const enc = new TextEncoder();

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}
const hex = (bytes) => Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");

// The team cookie (unchanged from the first version, so existing sign-ins carry on)
const teamToken = async (password) => hex(await hmac(password, "made-clear-pitch-v1"));
const proposalToken = async (password, slug) => hex(await hmac(password, "made-clear-proposal-cookie-v1:" + slug));

// A proposal's client password: 12 characters from an alphabet without look-alikes, shown as xxxx-xxxx-xxxx
const ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";
async function clientPassword(password, slug) {
  const bytes = await hmac(password, "made-clear-proposal-password-v1:" + slug);
  let out = "";
  for (let i = 0; i < 12; i++) out += ALPHABET[bytes[i] % ALPHABET.length];
  return out.slice(0, 4) + "-" + out.slice(4, 8) + "-" + out.slice(8);
}
const tidy = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// Constant-time comparison of two strings
function same(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
async function samePassword(given, expected) {
  // Compare HMACs so the comparison takes the same time whatever the lengths
  return same(hex(await hmac("compare", given)), hex(await hmac("compare", expected)));
}

function readCookie(req, name) {
  const raw = req.headers.get("cookie") || "";
  for (const part of raw.split(";")) {
    const [k, ...v] = part.trim().split("=");
    if (k === name) return v.join("=");
  }
  return "";
}

// Referrer-Policy sends other sites only our origin (never the deck or proposal address). It must not be
// "same-origin" or "no-referrer": YouTube refuses to play embeds that arrive with no referrer, so no film played.
const PRIVATE = { "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "private, no-store", "Referrer-Policy": "strict-origin-when-cross-origin" };
const escapeHtml = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function page(body, status = 200, extra = {}) {
  return new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>Made Clear</title><link href="/images/favicon.png" rel="icon" type="image/png"><style>
@font-face{font-family:Borna;src:url(/fonts/Borna-Regular.woff2) format("woff2");font-weight:400}
@font-face{font-family:Borna;src:url(/fonts/Borna-Bold.woff2) format("woff2");font-weight:700}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#fff;font:400 1rem/1.5 Borna,"Helvetica Neue",Arial,sans-serif;padding:1.5rem}
main{width:100%;max-width:24rem}h1{font-size:1.6rem;margin:0 0 .5rem}h1 span{background:#ff0;color:#000;padding:0 .2em}p{color:#bbb;margin:0 0 1.5rem}
label{display:block;font-weight:700;margin-bottom:.4rem}input{width:100%;padding:.8rem 1rem;border:1px solid #555;border-radius:6px;background:#111;color:#fff;font:inherit}
input:focus{outline:2px solid #ff0;outline-offset:2px}button{margin-top:1rem;width:100%;padding:.85rem 1rem;border:1px solid #ff0;border-radius:6px;background:#ff0;color:#000;font:700 1rem Borna,sans-serif;cursor:pointer}
button:hover{background:#fff;border-color:#fff}.err{color:#ff0;margin:0 0 1rem}a{color:#ff0}</style></head><body><main>${body}</main></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8", ...PRIVATE, ...extra } });
}

const form = (action, heading, intro, error) => `<h1>Made Clear <span>${heading}</span></h1><p>${intro}</p>
${error ? `<p class="err" role="alert">${error}</p>` : ""}<form method="post" action="${action}"><label for="pw">Password</label>
<input id="pw" name="password" type="password" autocomplete="current-password" required autofocus><button type="submit">Open</button></form>`;

const teamForm = (error) => form("/pitch/", "pitch", "This area is for the Made Clear team. Enter the password to open it.", error);
const proposalForm = (slug, error) => form(`/pitch/p/${slug}/`, "proposal", "Enter the password you were sent to open this proposal.", error);
const slowDown = () => new Promise((r) => setTimeout(r, 800));

// Team-only extras: on a proposal, the client link and password at the top of its Contents panel (in place of
// <!--team-info-->); on the proposals list, each proposal's password (an empty element with data-proposal-pw="slug")
async function addTeamInfo(html, password, origin) {
  const slugs = [...new Set([...html.matchAll(/data-proposal-pw="([a-z0-9-]+)"/g)].map((m) => m[1]))];
  for (const slug of slugs) {
    const pw = await clientPassword(password, slug);
    html = html.split(`data-proposal-pw="${slug}"></`).join(`data-proposal-pw="${slug}">${pw}</`);
  }
  const self = html.match(/<meta name="proposal-slug" content="([a-z0-9-]+)">/);
  if (self) {
    const pw = await clientPassword(password, self[1]);
    const link = `${origin}/pitch/p/${self[1]}/`;
    html = html.replace("<!--team-info-->", `<div class="contents_team" role="note"><p><strong>For the team</strong> (clients don't see this)</p><p>Client link: <code>${escapeHtml(link)}</code></p><p>Password: <code>${pw}</code></p><p><a href="/pitch/proposals/">All proposals</a></p></div>`);
  }
  return html;
}

export default async (req, context) => {
  const password = Netlify.env.get("PITCH_PASSWORD");
  if (!password) return page(`<h1>Made Clear <span>pitch</span></h1><p>The pitch password hasn't been set up yet. Add PITCH_PASSWORD in Netlify's environment variables and redeploy.</p>`, 503);

  const url = new URL(req.url);
  const path = url.pathname.replace(/\/+$/, "");
  const proposal = path.match(/^\/pitch\/p\/([a-z0-9-]+)(\/.*)?$/);
  const slug = proposal ? proposal[1] : null;
  const isTeam = same(readCookie(req, TEAM_COOKIE), await teamToken(password));
  const cookieName = slug ? "mc_p_" + slug : TEAM_COOKIE;
  const cookiePath = slug ? `/pitch/p/${slug}` : "/pitch";
  const setCookie = (value, maxAge) => `${cookieName}=${value}; Path=${cookiePath}; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;

  // Sign out
  if (path === "/pitch/logout" || (slug && proposal[2] === "/logout")) {
    return new Response(null, { status: 303, headers: { Location: slug ? `/pitch/p/${slug}/` : "/pitch/", "Set-Cookie": setCookie("", 0), ...PRIVATE } });
  }

  // A password sent from one of the forms
  if (req.method === "POST") {
    const data = await req.formData().catch(() => null);
    const given = String((data && data.get("password")) || "");
    if (slug) {
      if (given && (await samePassword(tidy(given), tidy(await clientPassword(password, slug))))) {
        return new Response(null, { status: 303, headers: { Location: `/pitch/p/${slug}/`, "Set-Cookie": setCookie(await proposalToken(password, slug), MAX_AGE), ...PRIVATE } });
      }
      if (given && (await samePassword(given, password))) {
        // The team password works on a proposal too, signing in to the whole area
        return new Response(null, { status: 303, headers: { Location: `/pitch/p/${slug}/`, "Set-Cookie": `${TEAM_COOKIE}=${await teamToken(password)}; Path=/pitch; HttpOnly; Secure; SameSite=Lax; Max-Age=${MAX_AGE}`, ...PRIVATE } });
      }
      await slowDown();
      return page(proposalForm(slug, "That password isn't right."), 401);
    }
    if (given && (await samePassword(given, password))) {
      return new Response(null, { status: 303, headers: { Location: "/pitch/", "Set-Cookie": setCookie(await teamToken(password), MAX_AGE), ...PRIVATE } });
    }
    await slowDown();
    return page(teamForm("That password isn't right."), 401);
  }

  // Who may see this page
  const isClient = slug && same(readCookie(req, "mc_p_" + slug), await proposalToken(password, slug));
  if (!isTeam && !isClient) return page(slug ? proposalForm(slug, "") : teamForm(""), 401);

  const res = await context.next();
  const type = res.headers.get("content-type") || "";
  if (!type.includes("text/html")) {
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(PRIVATE)) out.headers.set(k, v);
    return out;
  }

  let html = await res.text();
  if (slug && !isTeam) {
    const exp = html.match(/<meta name="proposal-expires" content="(\d{4}-\d{2}-\d{2})">/);
    if (exp && new Date(exp[1] + "T23:59:59Z") < new Date()) {
      return page(`<h1>Made Clear <span>proposal</span></h1><p>This proposal has expired. Please get in touch for an up-to-date version: <a href="mailto:hello@madeclearstudios.com">hello@madeclearstudios.com</a>.</p>`, 410);
    }
  }
  if (isTeam) html = await addTeamInfo(html, password, url.origin);
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  for (const [k, v] of Object.entries(PRIVATE)) headers.set(k, v);
  return new Response(html, { status: res.status, headers });
};

export const config = { path: ["/pitch", "/pitch/*"] };
