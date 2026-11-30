import { ArrowUpRight, Boxes, MessageSquareText, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/ContactSection';
import Hero from '../components/Hero';
import Industries from '../components/Industries';
import ProductCard from '../components/ProductCard';
import ProductFinder from '../components/ProductFinder';
import { ArrowLink, PageMetadata, Reveal, SectionHeading } from '../components/Ui';
import { featuredProducts } from '../data/catalogue';
import { departments } from '../data/categories';
import { imageUrl } from '../utils/assets';
import { pageInfo } from '../data/metadata';

const reasons = [
  { Icon: Boxes, title: 'One supplier, four departments', text: 'Source tyres, rims, accessories and workshop equipment in one place.' },
  { Icon: Ruler, title: 'Enquire by size and application', text: 'Share the sidewall marking, rim dimensions or equipment model you’re working with.' },
  { Icon: MessageSquareText, title: 'Speak directly with WINCO', text: 'Discuss options, specifications, availability and pricing by phone or WhatsApp.' },
];

export default function Home() {
  return (
    <>
      <PageMetadata {...pageInfo.home} />
      <Hero />
      <ProductFinder />
      <section className="section departments-section">
        <div className="container">
          <Reveal><SectionHeading label="Explore the catalogue" title="Shop by department."><ArrowLink to="/products">View all products</ArrowLink></SectionHeading></Reveal>
          <div className="department-grid">
            {departments.map(({ id, name, image, alt, description }, index) => (
              <Reveal key={id} delay={index * .07}>
                <Link className="department-card" to={`/products?department=${id}`}>
                  <img src={imageUrl(image)} alt={alt} loading="lazy" decoding="async" />
                  <div className="department-copy"><h3>{name}</h3><p>{description}</p></div>
                  <span className="department-arrow"><ArrowUpRight size={19} aria-hidden="true" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section featured-section">
        <div className="container">
          <Reveal><SectionHeading label="Featured catalogue entries" title="From road to worksite." description="Browse examples from across the range and enquire about availability."><ArrowLink to="/products">Browse catalogue</ArrowLink></SectionHeading></Reveal>
          <div className="product-grid featured-grid">{featuredProducts.map((product, index) => <Reveal key={product.id} delay={index * .06}><ProductCard product={product} /></Reveal>)}</div>
        </div>
      </section>
      <Industries />
      <section className="why-section">
        <div className="why-photo"><img src={imageUrl('warehouse.webp')} alt="Rows of tyres on racks in a warehouse" loading="lazy" decoding="async" /></div>
        <div className="why-content">
          <Reveal>
            <p className="eyebrow eyebrow-light">Why choose WINCO</p>
            <h2>Built around what<br />you operate.</h2>
            <ul>{reasons.map(({ Icon, title, text }) => <li key={title}><Icon size={22} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
            <ArrowLink className="text-link text-link-light" to="/about">About WINCO</ArrowLink>
          </Reveal>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
