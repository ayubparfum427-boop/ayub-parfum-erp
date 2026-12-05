// /start va boshqa xabarlarga "Do'konni ochish" tugmasi bilan javob
const crypto = require('crypto');
module.exports = async (req, res) => {
  const token = process.env.BOT_TOKEN;
  const secret = token && crypto.createHash('sha256').update('hook:' + token).digest('hex').slice(0, 40);
  if (!token || req.headers['x-telegram-bot-api-secret-token'] !== secret) return res.status(401).json({ ok: false });
  const up = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const m = up.message;
  if (m && m.chat) {
    const host = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;
    const isAdmin = String(m.chat.id) === String(process.env.ADMIN_CHAT_ID || '');
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: m.chat.id,
        text: (isAdmin ? "✅ Siz admin sifatida ulangansiz — yangi buyurtmalar shu chatga keladi.\n\n" : '') +
          "Assalomu alaykum! Kanselyariya do'konimizga xush kelibsiz 📚\nDaftar, ruchka, papka va boshqa mahsulotlarni ko'rish va buyurtma berish uchun pastdagi tugmani bosing.",
        reply_markup: { inline_keyboard: [[{ text: "🛍 Do'konni ochish", web_app: { url: host + '/' } }]] }
      })
    }).catch(() => {});
  }
  res.status(200).json({ ok: true });
};
