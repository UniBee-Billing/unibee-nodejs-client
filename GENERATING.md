# Generating the UniBee Node.js SDK

This SDK is **generated automatically** from the [UniBee API OpenAPI spec](https://api.unibee.top), in the same way as [unibee-ruby-client](https://github.com/UniBee-Billing/unibee-ruby-client).

## One-command setup (recommended)

From repo root, run:

```bash
./bootstrap.sh
```

This downloads the spec, runs the generator, runs `npm install`, and builds. See [BOOTSTRAP.md](BOOTSTRAP.md) for details.

---

## Manual generation

### Prerequisites

- **Docker** (recommended), or
- **Java 11+** (for JAR), or
- **Node.js** (for npx)

### Generate the client

```bash
./generate.sh
```

This will:

1. **Download the spec** to `.openapi-generator/spec.json` (with timeout), so the generator never hangs on a slow URL.
2. Run OpenAPI Generator (Docker, then JAR, then npx) with the local spec and `config.yaml`.
3. Write the SDK into the current directory (`api/`, `model/`, `api.ts`, `package.json`, `tsconfig.json`, etc.).

**If generation seems to hang** (e.g. at step 2 with Docker in WSL), use Java instead:

```bash
PREFER_JAR=1 ./generate.sh
```

You need Java 11+ installed. The script will try JAR first and skip Docker.

## Custom spec URL (optional)

To use a different spec URL (e.g. a local file or another environment):

```bash
UNIBEE_SPEC_URL="https://your-api.example.com/api.sdk.generator.json?hideSecurity=true" ./generate.sh
```

To increase spec download timeout (default 120s):

```bash
SPEC_TIMEOUT=300 ./generate.sh
```

## Without Docker

Run with `PREFER_JAR=1` so the script uses Java and downloads the CLI JAR automatically:

```bash
PREFER_JAR=1 ./generate.sh
```

Requires Java 11+.

## Config

Edit `config.yaml` to change npm package name, version, model naming, or other options. See [TypeScript Node generator docs](https://openapi-generator.tech/docs/generators/typescript-node/).
