import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { categories } from '../data/catalogue';
import { departments } from '../data/categories';
import { filterKeys, filterProducts, otherBrand } from '../utils/search';

const labels = { department: 'Department', category: 'Category', brand: 'Brand', size: 'Size', application: 'Application', type: 'Product type' };

function filterOptions(key, products) {
  if (key === 'department') return departments.map(({ id, name }) => [id, name]);
  if (key === 'category') return categories.filter(({ id }) => products.some(({ category }) => category === id)).map(({ id, name }) => [id, name]);
  const values = products.flatMap((product) => {
    if (key === 'size') return product.sizes;
    if (key === 'application') return product.applications;
    if (key === 'brand') return product.brand || otherBrand;
    return product.type;
  });
  return [...new Set(values)].sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).map((value) => [value, value === otherBrand ? 'Brand to be confirmed' : value]);
}

function nameFor(key, value) {
  if (key === 'department') return departments.find(({ id }) => id === value)?.name || value;
  if (key === 'category') return categories.find(({ id }) => id === value)?.name || value;
  return value === otherBrand ? 'Brand to be confirmed' : value;
}

export default function ProductFilters({ products, criteria, onChange, onReset }) {
  const [expanded, setExpanded] = useState(false);
  const active = filterKeys.filter((key) => criteria[key]);
  return (
    <aside className="filter-panel" aria-label="Catalogue filters">
      <button type="button" className="button button-outline filter-toggle" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="filter-fields"><SlidersHorizontal size={18} aria-hidden="true" /> Filters{active.length ? ` (${active.length})` : ''}</button>
      <div id="filter-fields" className={`filter-fields${expanded ? ' is-expanded' : ''}`}>
        <div className="filters-header"><h2><SlidersHorizontal size={17} aria-hidden="true" /> Filters</h2>{active.length > 0 && <button type="button" className="link-button" onClick={onReset}>Clear filters</button>}</div>
        {filterKeys.map((key) => {
          const options = filterOptions(key, filterProducts(products, { ...criteria, q: '' }, key));
          if (criteria[key] && !options.some(([value]) => value === criteria[key])) options.unshift([criteria[key], nameFor(key, criteria[key])]);
          return (
            <div key={key} className="filter-field">
              <label htmlFor={`filter-${key}`}>{labels[key]}</label>
              <select id={`filter-${key}`} value={criteria[key]} onChange={(event) => onChange(key, event.target.value)}>
                <option value="">Any {labels[key].toLowerCase()}</option>
                {options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
              </select>
            </div>
          );
        })}
      </div>
      {active.length > 0 && <div className="active-filters">{active.map((key) => <button type="button" key={key} onClick={() => onChange(key, '')} aria-label={`Remove ${labels[key].toLowerCase()} filter ${nameFor(key, criteria[key])}`}>{nameFor(key, criteria[key])}<X size={14} aria-hidden="true" /></button>)}</div>}
    </aside>
  );
}
