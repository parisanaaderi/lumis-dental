# Lumis Dental — Next.js

Next.js App Router migration of the Lumis Dental price-list website.

## Requirements
- Node.js 20.9 or newer

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm start
```

## Updating content
- Prices: `data/prices.ts`
- Contact details and icon paths: `data/contacts.ts`
- Brand asset: `public/assets/lumis-logo.svg`
- Contact icons: `public/assets/contact-icons/`

## Vercel
Import this GitHub repository into Vercel. Select the Next.js preset; default build settings are suitable. No environment variables are required for the current site.
