import { ArrowUpRight, CarFront, Construction, Factory, Pickaxe, Tractor, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { industries } from '../data/categories';
import { Reveal, SectionHeading } from './Ui';

const icons = [CarFront, Truck, Tractor, Construction, Factory, Pickaxe];

export default function Industries() {
  return (
    <section className="industries-section section">
      <div className="container">
        <Reveal><SectionHeading label="Who we serve" title="Industries served." description="From everyday mobility to specialist industrial applications." /></Reveal>
        <div className="industry-grid">
          {industries.map(({ name, category, description }, index) => {
            const Icon = icons[index];
            return <Reveal key={category} delay={(index % 3) * .06}><Link className="industry-card" to={`/products?department=tyres&category=${category}`}>
              <span className="industry-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true" /></span>
              <h3>{name}</h3><p>{description}</p><ArrowUpRight className="industry-arrow" size={18} aria-hidden="true" />
            </Link></Reveal>;
          })}
        </div>
      </div>
    </section>
  );
}
