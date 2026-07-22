# shared-proto

Single source of truth for the gateway ↔ ai-core contract.

## What lives here

- `openapi.json` — dumped from ai-core at build time (`GET /openapi.json`).
- `client/`     — TypeScript client generated from `openapi.json`, consumed by gateway.

## Regeneration (to wire in the next PR)

```bash
# 1. boot ai-core
docker compose up -d ai-core

# 2. dump the spec
curl -s http://localhost:8000/openapi.json > packages/shared-proto/openapi.json

# 3. generate the Nest client (openapi-generator-cli or openapi-typescript-codegen)
npx openapi-typescript-codegen \
  --input  packages/shared-proto/openapi.json \
  --output packages/shared-proto/client \
  --client fetch \
  --useOptions
```

Once this is in place, `apps/gateway/src/chat/chat.service.ts` deletes its
hand-written `fetch` and imports from `@platform/shared-proto` instead.

## Rule

If gateway needs to call ai-core, add the endpoint in ai-core first, regenerate,
then use it. Never the other way around.
