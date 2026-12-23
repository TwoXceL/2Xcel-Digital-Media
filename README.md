# 2xcel.net

The code behind [2xcel.net](https://2xcel.net). Hostinger builds and runs this branch.

- `src/`: the website. `server.ts`: the server. `public/`: files served as they are.
- `npm ci`, then `npm run build`, then `node dist/server.cjs` runs it locally.
- `npm run test:security` checks the payment, download and access rules.
- `.github/workflows/site-health.yml` checks the live site every 15 minutes.

This repository is public. Never commit passwords, keys, customer leads or links to paid files. Those belong in Hostinger's environment variables; `.env.example` lists the names.
