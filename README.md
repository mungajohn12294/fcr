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

## Configure after token deployment
Edit `.env.local`:
```env
NEXT_PUBLIC_FCR_MINT=YOUR_VERIFIED_SOLANA_MINT_ADDRESS
NEXT_PUBLIC_FCR_X_URL=https://x.com/YOUR_HANDLE
NEXT_PUBLIC_FCR_TELEGRAM_URL=https://t.me/YOUR_CHANNEL
```
Restart the dev server after changing environment variables. Once a valid mint exists and a Solana market pair is indexed by DexScreener, the website attempts to display price, FDV, 24-hour volume, liquidity, and a link to the live pair. The mint address is also used for the Solana Explorer link. Until then, trading is intentionally shown as unavailable.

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
