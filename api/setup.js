const { tg, APP } = require('./_tg');

module.exports = async (req, res) => {
  const key = (req.query && req.query.key) || '';
  if (!process.env.DM_SETUP_KEY || key !== process.env.DM_SETUP_KEY) return res.status(401).json({ error: 'no' });
  const me = await tg('getMe');
  const hook = await tg('setWebhook', {
    url: APP + '/api/webhook',
    secret_token: process.env.DM_WEBHOOK_SECRET,
    allowed_updates: ['message'],
    drop_pending_updates: true,
  });
  const menu = await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Ochish', web_app: { url: APP } } });
  const cmds = await tg('setMyCommands', { commands: [{ command: 'start', description: 'Ilovani ochish' }, { command: 'id', description: 'Telegram ID ni ko‘rish' }] });
  res.status(200).json({
    bot: me.ok ? { username: me.result.username, name: me.result.first_name } : me,
    webhook: hook.ok, menu: menu.ok, commands: cmds.ok,
  });
};
