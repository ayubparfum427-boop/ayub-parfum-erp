// Botni sozlash: menyu tugmasi "Do'kon", /start buyrug'i, webhook
const crypto = require('crypto');
module.exports = async (req, res) => {
  const token = process.env.BOT_TOKEN;
  if (!token) return res.status(500).json({ ok: false, error: 'BOT_TOKEN yo‘q' });
  const host = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
  const secret = crypto.createHash('sha256').update('hook:' + token).digest('hex').slice(0, 40);
  const call = (m, b) => fetch(`https://api.telegram.org/bot${token}/${m}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) }).then(r => r.json()).catch(e => ({ ok: false, description: String(e) }));
  const out = {
    bot: (await call('getMe', {})).result?.username || null,
    menu: (await call('setChatMenuButton', { menu_button: { type: 'web_app', text: "Do'kon", web_app: { url: host + '/' } } })).ok,
    commands: (await call('setMyCommands', { commands: [{ command: 'start', description: "Do'konni ochish" }] })).ok,
    webhook: (await call('setWebhook', { url: host + '/api/webhook', secret_token: secret, allowed_updates: ['message'] })).ok
  };
  res.status(200).json({ ok: out.menu, ...out });
};
