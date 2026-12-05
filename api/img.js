// Admin yuklagan mahsulot rasmi
const { sb } = require('./_kt');
module.exports = async (req, res) => {
  const id = String(req.query.id || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40);
  if (!id) return res.status(400).end();
  try {
    const r = await sb(`kt_images?id=eq.${id}&select=mime,b64`);
    if (!r || !r[0]) return res.status(404).end();
    res.setHeader('Content-Type', r[0].mime || 'image/webp');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    res.status(200).send(Buffer.from(r[0].b64, 'base64'));
  } catch (e) { res.status(500).end(); }
};
