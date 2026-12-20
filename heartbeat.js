// Smucci AI Hub heartbeat — add to any Node.js bot (Node 18+, built-in fetch).
//
//   const { beat, keepAlive } = require('./heartbeat');
//   keepAlive('mia');                                   // always-on bots
//   await beat('tg_mia_leads', { count: 1, message: 'Lead sent to sales' });
//   await beat('tg_mia_leads', { status: 'error', message: err.message });
//
// Environment variables: AI_HUB_URL, AI_HUB_SECRET (never commit them).

const URL = process.env.AI_HUB_URL || '';
const SECRET = process.env.AI_HUB_SECRET || '';

async function beat(key, { status = 'ok', message = '', count = 0, errors = 0 } = {}) {
  if (!URL || !SECRET) return false;
  try {
    const r = await fetch(URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: SECRET, key, status, message: String(message).slice(0, 300), count, errors, source: 'node' }),
      redirect: 'follow',
    });
    return r.ok;
  } catch {
    return false; // monitoring must never crash the bot
  }
}

function keepAlive(key, everyMin = 10) {
  beat(key, { message: 'alive' });
  return setInterval(() => beat(key, { message: 'alive' }), everyMin * 60 * 1000);
}

module.exports = { beat, keepAlive };
