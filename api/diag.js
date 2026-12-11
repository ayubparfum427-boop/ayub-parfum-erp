// vaqtinchalik: dm-api javob tezligini o'lchash (DM_SETUP_KEY bilan himoyalangan)
const URL = 'https://vpzhlmpsxoxaumtsvroy.supabase.co/functions/v1/dm-api';
async function t(headers) {
  const t0 = Date.now();
  const r = await fetch(URL, { method: 'POST', headers: Object.assign({ 'content-type': 'application/json' }, headers), body: JSON.stringify({ a: 'ping' }) });
  const txt = await r.text();
  return { ms: Date.now() - t0, status: r.status, body: txt.slice(0, 60), region: r.headers.get('x-sb-edge-region') || r.headers.get('sb-request-id') || '' };
}
module.exports = async (req, res) => {
  const key = (req.query && req.query.key) || '';
  if (!process.env.DM_SETUP_KEY || key !== process.env.DM_SETUP_KEY) return res.status(401).json({ error: 'no' });
  const out = { default: [], seoul: [] };
  for (let i = 0; i < 4; i++) out.default.push(await t({}));
  for (let i = 0; i < 4; i++) out.seoul.push(await t({ 'x-region': 'ap-northeast-2' }));
  try {
    const o = await fetch(URL, { method: 'OPTIONS', headers: { origin: 'https://ayub-parfum-erp.vercel.app', 'access-control-request-method': 'POST', 'access-control-request-headers': 'content-type,x-region' } });
    out.preflight = { status: o.status, allow: o.headers.get('access-control-allow-headers') };
  } catch (e) { out.preflight = String(e); }
  res.status(200).json(out);
};
