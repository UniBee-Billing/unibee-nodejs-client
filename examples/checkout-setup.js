/**
 * Example: Create a new checkout and get a checkout link
 * Run from repo root after: npm run build
 *   node examples/checkout-setup.js
 * Set UNIBEE_API_KEY and optionally UNIBEE_BASE_PATH
 */
const path = require('path');
const {
  CheckoutSetupApi,
  UnibeeApiMerchantCheckoutNewReq,
  UnibeeApiMerchantCheckoutGetLinkReq,
} = require(path.join(__dirname, '..', 'dist', 'api'));

const basePath = process.env.UNIBEE_BASE_PATH || 'https://api.unibee.top';
const apiKey = process.env.UNIBEE_API_KEY;
if (!apiKey) {
  console.error('Set UNIBEE_API_KEY environment variable');
  process.exit(1);
}

async function main() {
  const api = new CheckoutSetupApi(basePath);
  api.defaultHeaders = { Authorization: apiKey };

  // Create a new checkout
  const newReq = new UnibeeApiMerchantCheckoutNewReq();
  newReq.name = 'Example Checkout';
  newReq.description = 'Created from Node.js SDK example';
  const { body: checkoutDetail } = await api.merchantCheckoutNewCheckoutPost(newReq);
  const checkoutId = checkoutDetail?.data?.id;
  if (!checkoutId) {
    console.log('Checkout created (get link requires checkoutId and planId):', JSON.stringify(checkoutDetail, null, 2));
    return;
  }

  // Get checkout link for a plan (replace 123 with a real planId from your account)
  const planId = parseInt(process.env.UNIBEE_PLAN_ID || '0', 10);
  if (planId > 0) {
    const linkReq = new UnibeeApiMerchantCheckoutGetLinkReq();
    linkReq.checkoutId = checkoutId;
    linkReq.planId = planId;
    const { body: linkRes } = await api.merchantCheckoutGetLinkPost(linkReq);
    console.log('Checkout link:', JSON.stringify(linkRes, null, 2));
  } else {
    console.log('Checkout created. Set UNIBEE_PLAN_ID and run again to get link.');
    console.log('Checkout:', JSON.stringify(checkoutDetail, null, 2));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
