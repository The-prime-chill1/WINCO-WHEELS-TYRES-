import { useState } from 'react';
import { ArrowRight, Boxes, CircleDot, CircleGauge, Search, Wrench } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { departments, popularSizes } from '../data/categories';

const departmentIcons = { tyres: CircleDot, wheels: CircleGauge, accessories: Boxes, equipment: Wrench };

export function DepartmentLinks({ activeDepartment, onSelect }) {
  return (
    <ul className="nav-departments">
      {departments.map(({ id, name, description }) => {
        const Icon = departmentIcons[id];
        return (
          <li key={id}>
            <Link to={`/products?department=${id}`} onClick={onSelect} aria-current={activeDepartment === id ? 'page' : undefined}>
              <span className="nav-department-icon"><Icon size={19} strokeWidth={1.7} aria-hidden="true" /></span>
              <span className="nav-department-copy"><strong>{name}</strong><small>{description}</small></span>
              <ArrowRight className="nav-department-arrow" size={15} aria-hidden="true" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export function NavSearch({ onSelect, inputRef }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function submit(event) {
    event.preventDefault();
    const q = query.trim();
    if (!q) {
      inputRef.current?.focus();
      return;
    }
    onSelect();
    navigate(`/products?${new URLSearchParams({ q })}#search`);
  }

  return (
    <>
      <form className="nav-search-form" role="search" aria-label="Site catalogue" onSubmit={submit}>
        <label htmlFor="nav-search-input" className="sr-only">Search the catalogue</label>
        <Search size={19} aria-hidden="true" />
        <input id="nav-search-input" ref={inputRef} type="search" placeholder="Tyre size, product or equipment" value={query} onChange={(event) => setQuery(event.target.value)} />
        <button className="button button-primary" type="submit">Search <ArrowRight size={16} aria-hidden="true" /></button>
      </form>
      <div className="popular-sizes">
        <strong>Popular tyre sizes</strong>
        {popularSizes.map((size) => <Link key={size} to={`/products?${new URLSearchParams({ department: 'tyres', size })}#search`} onClick={onSelect}>{size}</Link>)}
      </div>
    </>
  );
}
