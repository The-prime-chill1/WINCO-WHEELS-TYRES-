import { tyres } from './tyres.js';
import { wheels } from './wheels.js';
import { accessories } from './accessories.js';
import { equipment } from './equipment.js';

export const products = [...tyres, ...wheels, ...accessories, ...equipment];
export const productsById = new Map(products.map((product) => [product.id, product]));
export const categories = [...new Map(products.map((product) => [product.category, {
  id: product.category,
  name: product.categoryName,
  department: product.department,
}])).values()];

export const featuredProducts = [
  'tyres-passenger-car-touring-tyres',
  'tyres-suv-4x4-all-terrain-at-tyres',
  'tyres-earth-moving-wheel-loader-tyres',
  'wheels-car-suv-rims-car-alloy-rims',
].map((id) => productsById.get(id));

export const catalogueOrder = [
  ...featuredProducts,
  ...products.filter((product) => !featuredProducts.includes(product)),
];
