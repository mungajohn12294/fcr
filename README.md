# Federal Crypto Reserve (FCR) — Solana community website

A responsive Next.js starter inspired by the structure of fcr.fund, with original copy and styling. It is deliberately transparent that FCR is an independent community token and that no government allocation, endorsement, or price floor exists.

## Requirements
- Node.js 20.9 or newer
- npm

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000.
Next.js does not load `.env.example` automatically; copy it to `.env.local` as shown, then restart the dev server after changing values.
Local development serves the site at `/`. The production build uses `/fcr` as its base path for the GitHub Pages project URL.

## Configure after token deployment
Edit `.env.local`:
```env
NEXT_PUBLIC_FCR_MINT=YOUR_VERIFIED_SOLANA_MINT_ADDRESS
NEXT_PUBLIC_FCR_X_URL=https://x.com/YOUR_HANDLE
NEXT_PUBLIC_FCR_TELEGRAM_URL=https://t.me/YOUR_CHANNEL
```
Restart the dev server after changing environment variables. The public `.env.example` is safe to commit; keep `.env.local` private. Once a mint is configured, its full address is displayed and chart links are offered for Pump.fun, DexScreener, Birdeye, and Jupiter. Independently verify the mint and trading pair before using any third-party link. Market data is loaded from DexScreener and may be delayed or unavailable.

This site does not connect to browser wallets. A MetaMask connection error in the browser is typically reported by the MetaMask extension, not by this app; disable the extension for the site to confirm.

## Deploy to GitHub Pages
The GitHub Actions workflow deploys automatically when changes are pushed to `master`. Ensure GitHub Pages is configured to use **GitHub Actions** as its build and deployment source. The build loads public settings from `.env.example`; keep secrets out of that file.

## Deploy to Vercel
1. Push this folder to a new GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Add the environment variables above in Project Settings → Environment Variables.
4. Deploy. Add a custom domain in Project Settings → Domains if you own one.

## Before mainnet launch
- Decide the final token supply and decimals.
- Create the SPL token using a reputable Solana tool and verify every transaction.
- Decide whether mint and freeze authorities should be revoked; understand that revocation is irreversible.
- Create and fund liquidity only after reviewing risks and fees.
- Verify the mint, metadata, authorities, liquidity pool, and social accounts independently.
- Replace all placeholder social links and update the privacy/legal text with jurisdiction-appropriate professional advice.
- Do not claim government endorsement, backing, allocations, guaranteed returns, or a price floor.

## Notes
- No private keys, seed phrases, wallet signing, or token deployment are included in this website.
- Market data is supplied by the public DexScreener API and may be delayed, unavailable, or inaccurate.
- The $4B / $4.00 arithmetic panel is clearly labelled hypothetical and is not an actual allocation or valuation.
