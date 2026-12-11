const { tg, APP } = require('./_tg');

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(200).send('ok');
  if (req.headers['x-telegram-bot-api-secret-token'] !== process.env.DM_WEBHOOK_SECRET) return res.status(401).end();
  try {
    const m = (req.body || {}).message;
    if (m && m.chat && m.from) {
      const text = String(m.text || '').trim();
      if (text.startsWith('/id')) {
        await tg('sendMessage', { chat_id: m.chat.id, text: 'Sizning Telegram ID: ' + m.from.id });
      } else {
        await tg('sendMessage', {
          chat_id: m.chat.id,
          text: 'Daro Mix School — xorijiy buyurtmalar, sizning daromadingiz!\n\nKurslar va bonuslarni ochish uchun pastdagi tugmani bosing.',
          reply_markup: { inline_keyboard: [[{ text: 'Ilovani ochish', web_app: { url: APP } }]] },
        });
      }
    }
  } catch (e) {}
  res.status(200).json({ ok: true });
};
