# Mamba Boutique – Demo Storefront
Next.js 14 + TypeScript + Tailwind + Zustand. Local sample data only. No payments, real orders or external services.

## Windows setup
1. Install Node.js 18.18+ LTS from https://nodejs.org
2. Extract the ZIP, open the folder in Command Prompt or PowerShell
3. Run:
```
npm install
npm run dev
```
4. Open http://localhost:3000

Other commands: `npm run build`, `npm start`, `npm run lint`, `npm test` (pricing tests).

## Demo notes
- Pages: `/`, `/shop`, `/products/[slug]`, `/combos?offer=tracks|shirts`, `/wedding`, `/cart` (checkout via "Proceed to Checkout"), `/wishlist`.
- Coupon: `MAMBA10`. Reset: footer "Reset demo data" (clears bag, wishlist and coupon only).
- Data: `lib/data.ts` (40 products, branch stock, offers, looks), `lib/pricing.ts` (shared offer maths in paise), `lib/store.ts` (persisted state).
- Images live in `public/images` (supplied sample photos, mapped to products in `components.tsx` → `IMG`). Sample images only: replace with owner-approved photos before launch.
- Stock, store details and checkout are demonstrations. Branch addresses, maps, phone and WhatsApp number are unconfirmed ("pending confirmation").

## Known limitations
Mega menus are simple link menus; reels are photo-style "Shop the Look" modals (3 looks, no video); scroll position is not explicitly restored; no automated browser tests; owner dashboard not built.
