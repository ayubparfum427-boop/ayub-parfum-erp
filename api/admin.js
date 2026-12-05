// Admin: faqat Telegram orqali kirgan va ADMIN_CHAT_ID ga mos foydalanuvchi
const crypto = require('crypto');
const { rpc, tgUser, isAdmin, body } = require('./_kt');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = body(req);
  const user = tgUser(b.initData);
  if (!isAdmin(user)) return res.status(200).json({ ok: false, admin: false });
  try {
    if (b.action === 'whoami') return res.status(200).json({ ok: true, admin: true });
    if (b.action === 'save') {
      const d = b.data;
      if (!d || !Array.isArray(d.products) || !Array.isArray(d.cats) || typeof d.settings !== 'object') return res.status(400).json({ ok: false, error: 'Noto‘g‘ri ma’lumot' });
      if (JSON.stringify(d).length > 900000) return res.status(400).json({ ok: false, error: 'Katalog juda katta' });
      const t = await rpc('kt_save', { d });
      return res.status(200).json({ ok: true, updated_at: t });
    }
    if (b.action === 'img') {
      const m = String(b.mime || 'image/webp');
      if (!/^image\/(webp|jpeg|png)$/.test(m)) return res.status(400).json({ ok: false, error: 'Rasm turi noto‘g‘ri' });
      const id = crypto.randomBytes(8).toString('hex');
      await rpc('kt_img_put', { iid: id, m, b: String(b.b64 || '') });
      return res.status(200).json({ ok: true, id });
    }
    if (b.action === 'imgdel') { await rpc('kt_img_del', { iid: String(b.id || '') }); return res.status(200).json({ ok: true }); }
    res.status(400).json({ ok: false, error: 'Noma’lum amal' });
  } catch (e) { res.status(500).json({ ok: false, error: String(e.message || e).slice(0, 200) }); }
};
