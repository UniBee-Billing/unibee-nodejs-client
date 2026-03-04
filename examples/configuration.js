/**
 * Example: Custom configuration (dedicated client, different base path or API key)
 * Run from repo root after: npm run build
 *   node examples/configuration.js
 * Set UNIBEE_API_KEY and optionally UNIBEE_BASE_PATH and UNIBEE_API_KEY_SECOND
 */
const path = require('path');
const { SubscriptionApi, PlanApi } = require(path.join(__dirname, '..', 'dist', 'api'));

const basePath = process.env.UNIBEE_BASE_PATH || 'https://api.unibee.top';
const apiKey = process.env.UNIBEE_API_KEY;
const apiKeySecond = process.env.UNIBEE_API_KEY_SECOND;

if (!apiKey) {
  console.error('Set UNIBEE_API_KEY environment variable');
  process.exit(1);
}

async function main() {
  // Default client
  const subscriptionApi = new SubscriptionApi(basePath);
  subscriptionApi.defaultHeaders = { Authorization: apiKey };

  // Dedicated client with custom base path (e.g. staging)
  const customBasePath = process.env.UNIBEE_BASE_PATH_CUSTOM || basePath;
  const planApi = new PlanApi(customBasePath);
  planApi.defaultHeaders = { Authorization: apiKeySecond || apiKey };

  console.log('Subscription API basePath:', subscriptionApi.basePath);
  console.log('Plan API basePath:', planApi.basePath);

  const { body: planList } = await planApi.merchantPlanListGet(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, 1, 5);
  console.log('Plans (first 5):', JSON.stringify(planList, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
