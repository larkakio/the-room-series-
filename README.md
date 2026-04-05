# The Room Series

Next.js app (`web/`) + Foundry contract (`contracts/`) for Base.

- **Frontend:** `cd web && npm install && npm run dev` — set variables from `web/.env.example`.
- **Contract:** `cd contracts && forge test`
- **Production:** https://the-room-series.vercel.app
- **Deploy (Vercel):** root directory `web`, env vars from `web/.env.example` (include `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_BASE_APP_ID`).
