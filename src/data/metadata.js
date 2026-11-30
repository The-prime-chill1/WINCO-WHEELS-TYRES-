export const defaultImage = 'hero.webp';
export const defaultImageAlt = 'Stacked tyres showing tread patterns';

export const pageInfo = {
  home: { title: 'From Bicycles to Heavy Machinery', description: 'Find tyres, wheels, rims, accessories and tyre-service equipment for everything from bicycles to heavy machinery. Enquire directly with WINCO.' },
  about: { title: 'About Us', description: 'Learn how WINCO supplies tyres, wheels, rims, accessories and workshop equipment for individual, commercial and industrial customers.', image: 'warehouse.webp', imageAlt: 'Rows of tyres in a warehouse' },
  products: { title: 'Product Catalogue', description: 'Search the WINCO catalogue by tyre size, application, product type, rim specification, category or brand.' },
  contact: { title: 'Contact WINCO', description: 'Enquire about tyre and wheel sizes, stock and pricing. Reach WINCO WHEELS & TYRES directly by WhatsApp, phone or email.' },
  missing: { title: 'Page not found', description: 'Explore the WINCO WHEELS & TYRES catalogue.', noIndex: true },
};

export function canonicalUrl(pathname, siteUrl) {
  return new URL(pathname.replace(/\/+$/, '') || '/', siteUrl).href;
}

export function productMetadata({ name, description, images }) {
  return { title: name, description, image: images[0].src, imageAlt: images[0].alt };
}
