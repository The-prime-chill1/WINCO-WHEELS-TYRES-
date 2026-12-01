import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Search, SearchX, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import CatalogueDirectory from '../components/CatalogueDirectory';
import ProductFilters from '../components/ProductFilters';
import { Breadcrumbs, PageMetadata } from '../components/Ui';
import { catalogueOrder, products } from '../data/catalogue';
import { departments } from '../data/categories';
import { filterKeys, filterProducts, sizeMentioned } from '../utils/search';
import { pageInfo } from '../data/metadata';
import { useInteractive } from '../utils/interactive';

const pageSize = 12;
const exampleSizes = [...new Set(products.flatMap(({ sizes }) => sizes))];

export default function Products() {
  const interactive = useInteractive();
  const [params, setParams] = useSearchParams();
  const criteria = Object.fromEntries(['q', ...filterKeys].map((key) => [key, params.get(key) || '']));
  const [query, setQuery] = useState(criteria.q);
  const matches = filterProducts(criteria.department || criteria.q ? products : catalogueOrder, criteria);
  const department = departments.find(({ id }) => id === criteria.department);
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(pages, Math.max(1, Number.parseInt(params.get('page'), 10) || 1));
  const start = (page - 1) * pageSize;
  const alternativeSize = criteria.size || sizeMentioned(exampleSizes, criteria.q);

  useEffect(() => { setQuery(criteria.q); }, [criteria.q]);

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (key === 'department') filterKeys.slice(1).forEach((filter) => next.delete(filter));
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next, { preventScrollReset: true });
  }

  function clearFilters() {
    const next = new URLSearchParams();
    if (criteria.q) next.set('q', criteria.q);
    setParams(next, { preventScrollReset: true });
  }

  function setPage(nextPage) {
    update('page', nextPage > 1 ? String(nextPage) : '');
    document.getElementById('results-title')?.focus();
  }

  function browseSize() {
    const next = new URLSearchParams({ department: 'tyres', size: alternativeSize });
    if (criteria.department === 'tyres' && criteria.category) next.set('category', criteria.category);
    setQuery('');
    setParams(next, { preventScrollReset: true });
  }

  return (
    <>
      <PageMetadata {...(department ? { title: department.name, description: department.description, image: department.image, imageAlt: department.alt } : pageInfo.products)} />
      <section className="page-banner catalogue-banner">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Products' }]} />
          <p className="eyebrow eyebrow-light">WINCO catalogue</p>
          <h1>{department?.name ?? 'Product catalogue'}<span>.</span></h1>
          <p>{department?.description ?? 'Explore tyres, wheels, rims, accessories and equipment from bicycles to heavy machinery.'}</p>
          <a href="#search" className="banner-search-link">{interactive ? 'Search' : 'Browse'} the catalogue <ArrowDown size={17} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="container">
          {interactive ? <>
          <div className="department-tabs" aria-label="Product departments">
            <button type="button" aria-pressed={!criteria.department} onClick={() => update('department', '')}>All Products</button>
            {departments.map(({ id, name }) => <button type="button" key={id} aria-pressed={id === criteria.department} onClick={() => update('department', id)}>{name}</button>)}
          </div>
          <form className="catalogue-search" role="search" onSubmit={(event) => { event.preventDefault(); update('q', query.trim()); }}>
            <label><Search size={22} aria-hidden="true" /><span className="sr-only">Search products</span><input type="search" id="search" placeholder="Product, tyre size, application or rim specification" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
            {query && <button className="icon-button search-clear" type="button" aria-label="Clear search" onClick={() => { setQuery(''); update('q', ''); document.getElementById('search')?.focus(); }}><X size={18} /></button>}
            <button type="submit" className="button button-primary">Search <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
          <div className="catalogue-layout">
            <ProductFilters products={products} criteria={criteria} onChange={update} onReset={clearFilters} />
            <div>
              <div className="results-heading">
                <h2 id="results-title" tabIndex={-1} aria-live="polite">{matches.length} {matches.length === 1 ? 'result' : 'results'}{criteria.q && ` for “${criteria.q}”`}</h2>
                <p>WINCO supplies new products. Example sizes are shown for reference. Ask WINCO to confirm specifications, fitment and stock.</p>
              </div>
              {matches.length ? <div className="product-grid catalogue-grid">{matches.slice(start, start + pageSize).map((product) => <ProductCard key={product.id} product={product} selectedSize={criteria.size} query={criteria.q} />)}</div> : (
                <div className="empty-state">
                  <SearchX size={34} aria-hidden="true" />
                  <h3>No matching products</h3>
                  <p>Try a tyre size or a broader equipment type. For a specific make or model, contact WINCO to confirm fitment.</p>
                  {criteria.q && alternativeSize && (!criteria.department || criteria.department === 'tyres') && <button type="button" className="button button-primary" onClick={browseSize}>Browse {alternativeSize} by size <ArrowRight size={16} aria-hidden="true" /></button>}
                  <button type="button" className="button button-outline" onClick={() => { setQuery(''); setParams(new URLSearchParams(), { preventScrollReset: true }); }}>Reset search and filters</button>
                </div>
              )}
              {pages > 1 && <nav className="pagination" aria-label="Catalogue pages">
                <button type="button" className="button button-outline" onClick={() => setPage(page - 1)} disabled={page === 1}><ArrowLeft size={17} aria-hidden="true" /> Previous</button>
                <span>Page {page} of {pages}</span>
                <button type="button" className="button button-outline" onClick={() => setPage(page + 1)} disabled={page === pages}>Next <ArrowRight size={17} aria-hidden="true" /></button>
              </nav>}
            </div>
          </div>
          </> : <CatalogueDirectory products={matches} />}
        </div>
      </section>
    </>
  );
}
