// Umumiy yordamchilar: Supabase (anon kalit + himoyalangan RPC) va Telegram tekshiruvi
const crypto = require('crypto');
const SB = (process.env.SUPABASE_URL || '').replace(/\/$/, '');
const KEY = process.env.SUPABASE_ANON_KEY || '';
const SECRET = process.env.KT_SECRET || '';

async function sb(path, opt = {}) {
  const r = await fetch(`${SB}/rest/v1/${path}`, {
    method: opt.method || 'GET',
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json', ...(opt.headers || {}) },
    body: opt.body ? JSON.stringify(opt.body) : undefined
  });
  const t = await r.text();
  if (!r.ok) throw new Error(`Baza xatosi ${r.status}: ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}
const rpc = (fn, args) => sb(`rpc/${fn}`, { method: 'POST', body: { sec: SECRET, ...args } });

function tgUser(initData) {
  const token = process.env.BOT_TOKEN;
  if (!initData || !token) return null;
  try {
    const p = new URLSearchParams(initData);
    const hash = p.get('hash'); p.delete('hash');
    const str = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
    const secret = crypto.createHmac('sha256', 'WebAppData').update(token).digest();
    if (crypto.createHmac('sha256', secret).update(str).digest('hex') !== hash) return null;
    if (Date.now() / 1000 - Number(p.get('auth_date') || 0) > 86400 * 7) return null;
    return JSON.parse(p.get('user') || 'null');
  } catch (e) { return null; }
}
function isAdmin(user) {
  if (!user) return false;
  const ids = String(process.env.ADMIN_IDS || process.env.ADMIN_CHAT_ID || '').split(/[,\s]+/).filter(Boolean);
  return ids.includes(String(user.id));
}
function body(req) { return typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {}); }
module.exports = { sb, rpc, tgUser, isAdmin, body };
