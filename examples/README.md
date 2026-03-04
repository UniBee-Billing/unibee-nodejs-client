# UniBee Node.js SDK — Examples

Run from the **repository root** after building:

```bash
npm run build
```

Then run any example:

```bash
# List subscriptions (requires UNIBEE_API_KEY)
UNIBEE_API_KEY=your_merchant_api_key node examples/list-subscriptions.js

# Get invoice by ID
UNIBEE_API_KEY=your_key node examples/get-invoice.js <invoiceId>

# Create checkout (optionally set UNIBEE_PLAN_ID to get link)
UNIBEE_API_KEY=your_key node examples/checkout-setup.js

# Custom configuration (optional: UNIBEE_API_KEY_SECOND, UNIBEE_BASE_PATH_CUSTOM)
UNIBEE_API_KEY=your_key node examples/configuration.js
```

## Environment variables

| Variable | Description | Default |
|----------|-------------|---------|
| `UNIBEE_API_KEY` | Merchant API key (from UniBee Dashboard) | — (required) |
| `UNIBEE_BASE_PATH` | API base URL | `https://api.unibee.top` |
| `UNIBEE_PLAN_ID` | Plan ID for checkout link example | — |
| `UNIBEE_API_KEY_SECOND` | Second API key (configuration example) | same as UNIBEE_API_KEY |
| `UNIBEE_BASE_PATH_CUSTOM` | Custom base path (configuration example) | same as UNIBEE_BASE_PATH |
