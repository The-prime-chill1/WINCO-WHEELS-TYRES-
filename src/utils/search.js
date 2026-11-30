import { departments } from '../data/categories';

export const filterKeys = ['department', 'category', 'brand', 'size', 'application', 'type'];
export const otherBrand = 'brand-to-confirm';

export function normalize(value) {
  return String(value).normalize('NFKD').toLowerCase().replace(/\btires?\b/g, 'tyre').replace(/\btyres\b/g, 'tyre').replace(/×/g, 'x').replace(/[\u2010-\u2015]/g, '-').trim();
}

function searchable(value) {
  return normalize(value)
    .replace(/(\d)\s*r\s*(\d)/g, '$1r$2')
    .replace(/(\d)\s*([x/-])\s*(\d)/g, '$1$2$3')
    .replace(/([^\d])-/g, '$1 ')
    .replace(/[^a-z0-9./-]+/g, ' ');
}

const departmentNames = new Map(departments.map(({ id, name }) => [id, name]));
const searchIndex = new WeakMap();

function indexedText(product) {
  if (!searchIndex.has(product)) {
    const specs = Object.entries(product.specifications).map(([name, value]) =>
      `${name.replace(/([A-Z])/g, ' $1')} ${value}`);
    searchIndex.set(product, searchable([
      product.name, product.categoryName, departmentNames.get(product.department),
      product.brand, ...product.sizes, ...product.applications, ...product.compatibility,
      ...specs, ...product.features,
    ].filter(Boolean).join(' ')));
  }
  return searchIndex.get(product);
}

export function filterProducts(products, criteria, except) {
  const terms = searchable(criteria.q ?? '').split(/\s+/).filter(Boolean);
  return products.filter((product) => {
    if (terms.length && !terms.every((term) => indexedText(product).includes(term))) return false;
    return filterKeys.every((key) => {
      const value = criteria[key];
      if (key === except || !value) return true;
      if (key === 'brand') return (product.brand || otherBrand) === value;
      if (key === 'size') return product.sizes.some((size) => searchable(size) === searchable(value));
      if (key === 'application') return product.applications.includes(value);
      return product[key] === value;
    });
  });
}

export function sizeMentioned(sizes, query) {
  const words = searchable(query).split(/\s+/);
  return sizes.find((size) => words.includes(searchable(size)));
}
