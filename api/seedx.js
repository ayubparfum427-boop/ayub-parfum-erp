module.exports = async (req, res) => {
  if (!process.env.DM_SETUP_KEY || (req.query && req.query.key) !== process.env.DM_SETUP_KEY) return res.status(401).json({ error: 'no' });
  try {
    const r = await fetch('https://vpzhlmpsxoxaumtsvroy.supabase.co/functions/v1/seed-tmp?k=seedk-9c41e7a2');
    res.status(200).send(r.status + ' ' + (await r.text()));
  } catch (e) { res.status(500).send(String(e)); }
};
