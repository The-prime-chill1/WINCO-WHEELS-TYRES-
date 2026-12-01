import { Link } from 'react-router-dom';
import { departments } from '../data/categories';

export default function CatalogueDirectory({ products }) {
  return (
    <div className="catalogue-directory">
      <div className="results-heading">
        <h2 id="search" tabIndex={-1}>Browse the catalogue</h2>
        <p>Choose a department to see example products, sizes and enquiry links.</p>
      </div>
      {departments.map(({ id, name }) => {
        const entries = products.filter((product) => product.department === id);
        return entries.length > 0 && (
          <details key={id}>
            <summary>{name}</summary>
            <ul>
              {entries.map((product) => <li key={product.id}><Link to={`/products/${product.id}`}>{product.name}</Link></li>)}
            </ul>
          </details>
        );
      })}
      {products.length === 0 && <Link className="text-link" to="/products">Browse all products</Link>}
    </div>
  );
}
