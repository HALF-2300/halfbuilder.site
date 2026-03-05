# Halfbuilder Website (Cosmic)

Static Vanilla HTML site. Served locally by Express; production on Cloudflare Pages + Functions.

## Run locally

```bash
# From project root
npm run serve:cosmic    # http://localhost:3170
# or
npm run serve:website  # http://localhost:3150
```

## Deploy (Cloudflare Pages)

1. Create Pages project (root = `/website`)
2. Create D1: `wrangler d1 create halfbuilder_db`
3. Apply schema: `wrangler d1 execute halfbuilder_db --file ../schema.sql`
4. Bind D1 in `wrangler.toml` / Pages settings
5. Add env vars (see `.env.example`)
6. Deploy

## Mission Spec

See [../docs/MISSION_SPEC_COSMIC_WEBSITE.md](../docs/MISSION_SPEC_COSMIC_WEBSITE.md).
