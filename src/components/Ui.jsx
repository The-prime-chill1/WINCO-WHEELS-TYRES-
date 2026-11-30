import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { imageUrl } from '../utils/assets';
import { defaultImage, defaultImageAlt, siteName } from '../data/metadata';

export function Reveal({ children, className, delay = 0 }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .48, delay }}>{children}</motion.div>;
}

export function SectionHeading({ label, title, description, children }) {
  return (
    <div className="section-heading">
      <div>
        {label && <p className="eyebrow">{label}</p>}
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {children}
    </div>
  );
}

export function ArrowLink({ to, children, className = 'text-link' }) {
  return <Link to={to} className={className}>{children}<ArrowRight size={18} aria-hidden="true" /></Link>;
}

export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map(({ label, to }) => <li key={label}><ChevronRight size={13} aria-hidden="true" />{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>)}
      </ol>
    </nav>
  );
}

function setMeta(attribute, name, value) {
  let node = document.head.querySelector(`meta[${attribute}="${name}"]`);
  if (!node) {
    node = document.createElement('meta');
    node.setAttribute(attribute, name);
    document.head.append(node);
  }
  node.content = value;
}

export function PageMetadata({ title, description, image = defaultImage, imageAlt = defaultImageAlt }) {
  useEffect(() => {
    const fullTitle = `${title} | ${siteName}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', new URL(imageUrl(image), document.baseURI).href);
    setMeta('property', 'og:image:alt', imageAlt);
    setMeta('property', 'og:url', window.location.href);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = window.location.origin + window.location.pathname;
  }, [title, description, image, imageAlt]);
  return null;
}
