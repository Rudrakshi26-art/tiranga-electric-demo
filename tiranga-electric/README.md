# Tiranga Electric (React + Vite)

## Run in VS Code
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Forms
Copy `.env.example` to `.env` and set `VITE_FORM_ENDPOINT` (Formspree, Getform or your own API).
If it is empty, every form opens WhatsApp to +91 8329957489 with the details filled in.

## Where things are
- `src/data/products.js`  all 6 models and their specs (copied from the live site)
- `src/data/site.js`      address, phones, email, About text, state list
- `src/data/dealers.js`   add dealers here for the Find our Dealer page
- `src/pages/ProductDetail.jsx`  3 layouts: cargo (Vajra, Pro, Neo), commuter (Nandi, Epic), sport (Vyom)
- `src/components/VideoHero.jsx` Energox-style video hero
- `src/components/QuoteSection.jsx` Solatec-style quote form

## Before launch
- Images and videos still load from tirangaelectric.com. Download them into `public/` and update `IMG` in `src/data/site.js`.
- Product colour swatches were not readable on the old pages, so they are not included.
- Add a real dealer list and decide where leads should go.
