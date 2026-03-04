# Full bootstrap (one command)

**`./bootstrap.sh`** runs: generate SDK from OpenAPI spec → npm install → build.

```bash
./bootstrap.sh
```

## What it does

| Step | Action |
|------|--------|
| 1 | **Generate** — Download spec, run OpenAPI Generator (typescript-node), write api/, model/, package.json, tsconfig.json |
| 2 | **npm install** — Install dependencies |
| 3 | **Build** — Run `npm run build` (TypeScript → dist/) |

## Options

- **Skip build:** `SKIP_BUILD=1 ./bootstrap.sh`
- **Custom API spec:** `UNIBEE_SPEC_URL="https://..." ./bootstrap.sh` (passed through to generate.sh)
- **Use Java JAR instead of Docker:** `PREFER_JAR=1 ./bootstrap.sh`

## After bootstrap

```bash
npm run build
node -e "const unibee = require('./dist/api'); console.log('SubscriptionApi' in unibee)"
# => true
```

See [GENERATING.md](GENERATING.md) for generate-only steps and custom spec URL.
