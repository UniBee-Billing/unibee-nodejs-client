# UniBee Node.js SDK

The official Node.js/TypeScript library for the [UniBee Billing API](https://unibee.top). It provides a simple way to integrate subscriptions, invoices, payments, users, plans, and more into your Node.js or TypeScript application.

## Documentation

- [API reference](https://api.unibee.top/swagger) — UniBee API overview and dashboard
- [OpenAPI spec](https://api.unibee.top/swagger) — full endpoint definition

## Installation

```bash
npm install unibee
```

Or with yarn:

```bash
yarn add unibee
```

### Requirements

- **Node.js 16+**

## Usage

Configure the client with your merchant credentials (from the [UniBee Dashboard](https://app.unibee.top)):

```javascript
const { SubscriptionApi, InvoiceApi, PlanApi, CheckoutSetupApi } = require('unibee');

const basePath = 'https://api.unibee.top';
const apiKey = 'your_merchant_api_key';

// Create API instances and set Authorization header
const subscriptionApi = new SubscriptionApi(basePath);
subscriptionApi.defaultHeaders = { Authorization: apiKey };

const invoiceApi = new InvoiceApi(basePath);
invoiceApi.defaultHeaders = { Authorization: apiKey };

const planApi = new PlanApi(basePath);
planApi.defaultHeaders = { Authorization: apiKey };

const checkoutApi = new CheckoutSetupApi(basePath);
checkoutApi.defaultHeaders = { Authorization: apiKey };
```

### Examples

List subscriptions:

```javascript
const { SubscriptionApi } = require('unibee');

const api = new SubscriptionApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

const { body } = await api.merchantSubscriptionListGet();
// => subscription list response
```

Get a single invoice:

```javascript
const { InvoiceApi } = require('unibee');

const api = new InvoiceApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

const invoiceId = 'your_invoice_id';
const { body } = await api.merchantInvoiceDetailGet(invoiceId);
```

List plans:

```javascript
const { PlanApi } = require('unibee');

const api = new PlanApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

const { body } = await api.merchantPlanListGet();
```

Create a checkout session:

```javascript
const { CheckoutSetupApi, UnibeeApiMerchantCheckoutNewReq } = require('unibee');

const api = new CheckoutSetupApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

const req = new UnibeeApiMerchantCheckoutNewReq();
req.name = 'My Checkout';
req.description = 'Optional description';
const { body } = await api.merchantCheckoutNewCheckoutPost(req);
```

Get a checkout link (for a plan):

```javascript
const { CheckoutSetupApi, UnibeeApiMerchantCheckoutGetLinkReq } = require('unibee');

const api = new CheckoutSetupApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

const req = new UnibeeApiMerchantCheckoutGetLinkReq();
req.checkoutId = 123;
req.planId = 456;
const { body } = await api.merchantCheckoutGetLinkPost(req);
```

### Per-request configuration

Use a dedicated client with a different base path or headers:

```javascript
const { SubscriptionApi } = require('unibee');

const api = new SubscriptionApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'another_key' };

const { body } = await api.merchantSubscriptionListGet();
```

### Error handling

```javascript
const { InvoiceApi, HttpError } = require('unibee');

const api = new InvoiceApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'your_merchant_api_key' };

try {
  const { body } = await api.merchantInvoiceDetailGet(invoiceId);
} catch (err) {
  if (err instanceof HttpError) {
    console.log('HTTP status:', err.statusCode);
    console.log('Response:', err.body);
  }
  throw err;
}
```

## Configuration

| Option           | Description              | Default                |
| ---------------- | ------------------------- | ---------------------- |
| `basePath`       | API base URL (constructor) | `https://api.unibee.top` |
| `defaultHeaders` | Auth header, e.g. `{ Authorization: 'your_key' }` | — |
| `timeout`        | Request timeout (if supported) | — |

Example with custom host:

```javascript
const api = new SubscriptionApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: 'Bearer your_key' };
```

## TypeScript

The package includes TypeScript definitions. Use the same API with types:

```typescript
import { SubscriptionApi, MerchantSubscriptionListGet200Response } from 'unibee';

const api = new SubscriptionApi('https://api.unibee.top');
api.defaultHeaders = { Authorization: process.env.UNIBEE_API_KEY! };

const { body }: { body: MerchantSubscriptionListGet200Response } =
  await api.merchantSubscriptionListGet();
```

## License

MIT. See [LICENSE](LICENSE) for details.
