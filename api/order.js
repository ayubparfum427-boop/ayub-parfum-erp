// Buyurtmani Telegram bot orqali admin guruhiga yuboradi.
// Vercel sozlamalari: BOT_TOKEN (BotFather'dan), ADMIN_CHAT_ID (guruh yoki admin ID)
const crypto = require('crypto');

function checkInitData(initData, token) {
  try {
    if (!initData) return false;
    const p = new URLSearchParams(initData);
    const hash = p.get('hash'); p.delete('hash');
    const str = [...p.entries()].sort(([a],[b]) => a.localeCompare(b)).map(([k,v]) => `${k}=${v}`).join('\n');
    const secret = crypto.createHmac('sha256', 'WebAppData').update(token).digest();
    return crypto.createHmac('sha256', secret).update(str).digest('hex') === hash;
  } catch (e) { return false; }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const token = process.env.BOT_TOKEN, chat = process.env.ADMIN_CHAT_ID;
  if (!token || !chat) return res.status(500).json({ ok: false, error: 'BOT_TOKEN yoki ADMIN_CHAT_ID kiritilmagan' });
  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  let text = String(body.text || '').slice(0, 3800);
  if (!text) return res.status(400).json({ ok: false });
  text += checkInitData(body.initData, token) ? '\n✅ Telegram orqali tasdiqlangan' : '\n⚠️ Telegramdan tashqarida yuborilgan';
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true })
  });
  const j = await r.json().catch(() => ({}));
  return res.status(j.ok ? 200 : 502).json({ ok: !!j.ok });
};
