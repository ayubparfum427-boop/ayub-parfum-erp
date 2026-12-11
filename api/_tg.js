const APP = 'https://ayub-parfum-erp.vercel.app';
async function tg(method, body) {
  const r = await fetch('https://api.telegram.org/bot' + process.env.DM_BOT_TOKEN + '/' + method, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body || {}),
  });
  return r.json();
}
module.exports = { tg, APP };
