# Trending deals

GitHub Pages serves the directory. A separate Cloudflare Worker counts outbound clicks from the directory and comparison dialog. The directory stays usable if the counter is offline.

The Worker reads the production JSON feed every five minutes on demand to validate seasonal IDs and deadlines. A SQLite Durable Object aggregates clicks by offer and minute. Results are cached for one minute and the page refreshes them every five minutes. Rankings are approximate. The browser deduplicates within a page load and the edge limits submissions to 15 per minute per IP. Neither measure establishes unique visitors.

## Development

Run `npx wrangler@4 dev --local --config trends/wrangler.jsonc --port 8819` from the repo root. Test with an active seasonal ID from the JSON feed against localhost only.

```sh
curl -i -X POST -H 'Origin: https://dealatlas.github.io' 'http://localhost:8819/click?id=vectorai'
curl http://localhost:8819/trends
```

Expect HTTP 204 and a record with positive day and week totals after the cache expires. Invalid offers return 404 and other origins return 403.

Deploy changes separately with `npx wrangler@4 deploy --config trends/wrangler.jsonc` in the owning account. Forks should update the API URL in site/filter.js and the origin and feed path in trends/worker.mjs before deployment.
