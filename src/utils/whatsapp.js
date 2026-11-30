import { rimFields } from '../data/wheels';
import { siteName } from '../data/metadata';

export const businessName = siteName;
export const phoneDisplay = '+234 802 353 9854';
export const phoneHref = 'tel:+2348023539854';
export const businessEmail = 'wincowheelsandtyres@gmail.com';

export function whatsappLink(message = '') {
  return `https://wa.me/2348023539854${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function productEnquiry(product, { size, rimSpecs } = {}) {
  const lines = [`Hello ${businessName}, I am interested in ${product.name}. Please provide information about its availability, sizes and pricing.`];
  if (size) lines.push(`Tyre size: ${size}`);
  if (product.department === 'wheels') {
    const values = rimSpecs ?? rimFields.map(([id, label]) => [label, product.specifications[id] || (id === 'compatibility' ? product.compatibility.join(', ') : '')]);
    const specs = values.filter(([, value]) => String(value ?? '').trim()).map(([label, value]) => `${label}: ${value}`);
    lines.push(specs.length ? `Rim specifications: ${specs.join(', ')}.` : 'Please confirm rim diameter, width, bolt pattern, offset, centre bore, load capacity and compatibility.');
  }
  if (product.department === 'equipment') lines.push(`Equipment: ${product.name}`);
  return whatsappLink(lines.join('\n'));
}
