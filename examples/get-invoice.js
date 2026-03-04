/**
 * Example: Get a single invoice by ID
 * Run from repo root after: npm run build
 *   node examples/get-invoice.js <invoiceId>
 * Set UNIBEE_API_KEY and optionally UNIBEE_BASE_PATH
 */
const path = require('path');
const { InvoiceApi, HttpError } = require(path.join(__dirname, '..', 'dist', 'api'));

const basePath = process.env.UNIBEE_BASE_PATH || 'https://api.unibee.top';
const apiKey = process.env.UNIBEE_API_KEY;
if (!apiKey) {
  console.error('Set UNIBEE_API_KEY environment variable');
  process.exit(1);
}

const invoiceId = process.argv[2];
if (!invoiceId) {
  console.error('Usage: node examples/get-invoice.js <invoiceId>');
  process.exit(1);
}

async function main() {
  const api = new InvoiceApi(basePath);
  api.defaultHeaders = { Authorization: apiKey };

  try {
    const { body } = await api.merchantInvoiceDetailGet(invoiceId);
    console.log('Invoice:', JSON.stringify(body, null, 2));
  } catch (err) {
    if (err instanceof HttpError) {
      console.error('HTTP status:', err.statusCode);
      console.error('Response:', err.body);
    }
    throw err;
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
