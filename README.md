# WINCO WHEELS & TYRES

A frontend catalogue for tyres, wheels and rims, accessories, and workshop equipment. Customers can search the catalogue and contact WINCO via WhatsApp, phone, or email.

## Run locally

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/` and `npm run preview` to check it locally. The build generates HTML for each page, page metadata, `sitemap.xml` and `robots.txt`. The HTML supports catalogue browsing and contact links when scripts are blocked. Search, filters and enquiry forms require JavaScript. The build uses `https://winco-wheels-tyres.vercel.app` as the public origin. Set `WINCO_SITE_URL` at build time if the public domain changes. Serve `dist/` from a static host with directory index support and use `404.html` for unmatched URLs.

## Update the catalogue

The four department files in `src/data/` hold the catalogue. Each product type can be a name or an object with a description, sizes, images, brand, technical specifications, applications, compatibility, and features. Add verified vehicle and equipment models to `compatibility` so customers can search for them.

The initial entries use reference photography and example tyre sizes. Update the entry with confirmed product information and set `demo: false` when publishing a verified product. The wheel mark comes from the supplied design reference. Photo credits are in [IMAGE-CREDITS.md](IMAGE-CREDITS.md).

Business contact details are in `src/utils/whatsapp.js`.
