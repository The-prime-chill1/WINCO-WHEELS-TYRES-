import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { departments, popularSizes } from '../data/categories';
import { useInteractive } from '../utils/interactive';

export default function ProductFinder() {
  const interactive = useInteractive();
  const [query, setQuery] = useState('');
  const [department, setDepartment] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (department) params.set('department', department);
    navigate(`/products${params.size ? `?${params}` : ''}#search`);
  }

  return (
    <section id="finder" className="finder-section" aria-labelledby="finder-title">
      <div className="container finder-inner">
        <div className="finder-heading">
          <p className="eyebrow">Product finder</p>
          <h2 id="finder-title">Find the right fit.</h2>
          <p>{interactive ? 'Search by size, vehicle type, equipment or product name.' : 'Browse products by department and check example sizes.'}</p>
        </div>
        <div className="finder-controls">
          {interactive ? <>
          <form className="finder-form" role="search" onSubmit={handleSubmit}>
            <label className="finder-search"><Search size={21} aria-hidden="true" /><span className="sr-only">Search the catalogue</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="e.g. 205/55 R16 or Wheel Loader" /></label>
            <label className="finder-department"><span className="sr-only">Department</span><select value={department} onChange={(event) => setDepartment(event.target.value)}><option value="">All Departments</option>{departments.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select></label>
            <button className="button button-primary" type="submit">Find Products <ArrowRight size={17} aria-hidden="true" /></button>
          </form>
          <div className="popular-sizes"><strong>Popular sizes</strong>{popularSizes.map((size) => <Link key={size} to={`/products?${new URLSearchParams({ department: 'tyres', size })}#search`}>{size}</Link>)}</div>
          </> : <Link className="button button-primary" to="/products#search">Browse Products <ArrowRight size={17} aria-hidden="true" /></Link>}
        </div>
      </div>
    </section>
  );
}
