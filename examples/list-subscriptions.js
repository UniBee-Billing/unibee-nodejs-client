/**
 * Example: List subscriptions
 * Run from repo root after: npm run build
 *   node examples/list-subscriptions.js
 * Set UNIBEE_API_KEY and optionally UNIBEE_BASE_PATH (default https://api.unibee.top)
 */
const path = require('path');
const { SubscriptionApi } = require(path.join(__dirname, '..', 'dist', 'api'));

const basePath = process.env.UNIBEE_BASE_PATH || 'https://api.unibee.top';
const apiKey = process.env.UNIBEE_API_KEY;
if (!apiKey) {
  console.error('Set UNIBEE_API_KEY environment variable');
  process.exit(1);
}

async function main() {
  const api = new SubscriptionApi(basePath);
  api.defaultHeaders = { Authorization: apiKey };

  const { body } = await api.merchantSubscriptionListGet(
    undefined, undefined, undefined, undefined, undefined, undefined,
    undefined, undefined, undefined, undefined, undefined, undefined,
    0, 10, undefined, undefined
  );
  console.log('Subscriptions:', JSON.stringify(body, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
