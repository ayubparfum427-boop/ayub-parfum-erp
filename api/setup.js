const { tg, APP } = require('./_tg');

module.exports = async (req, res) => {
  const key = (req.query && req.query.key) || '';
  if (!process.env.DM_SETUP_KEY || key !== process.env.DM_SETUP_KEY) return res.status(401).json({ error: 'no' });
  const me = await tg('getMe');
  if (req.query.diag) {
    const mb = await tg('getChatMenuButton', {});
    const wh = await tg('getWebhookInfo');
    return res.status(200).json({
      me: me.result && { username: me.result.username, has_main_web_app: me.result.has_main_web_app, can_join_groups: me.result.can_join_groups },
      menu: mb.result,
      webhook: wh.result && { url: wh.result.url, pending: wh.result.pending_update_count, last_error: wh.result.last_error_message },
    });
  }
  const hook = await tg('setWebhook', {
    url: 'https://vpzhlmpsxoxaumtsvroy.supabase.co/functions/v1/dm-api',
    secret_token: process.env.DM_SB_WEBHOOK || (req.query && req.query.wh) || '',
    allowed_updates: ['message', 'callback_query'],
    drop_pending_updates: true,
  });
  const menu = await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'Ochish', web_app: { url: APP } } });
  const cmds = await tg('setMyCommands', { commands: [{ command: 'start', description: 'Ilovani ochish' }, { command: 'id', description: 'Telegram ID ni ko‘rish' }] });
  res.status(200).json({
    bot: me.ok ? { username: me.result.username, name: me.result.first_name } : me,
    webhook: hook.ok, menu: menu.ok, commands: cmds.ok,
  });
};
