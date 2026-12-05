// Ommaviy katalog: mahsulotlar, kategoriyalar, do'kon sozlamalari
const { sb } = require('./_kt');
module.exports = async (req, res) => {
  try {
    const r = await sb('kt_catalog?id=eq.1&select=data,updated_at');
    res.setHeader('Cache-Control', 'public, s-maxage=5, stale-while-revalidate=60');
    res.status(200).json(r && r[0] ? { ok: true, ...r[0] } : { ok: true, data: null });
  } catch (e) { res.status(200).json({ ok: false, data: null }); }
};
