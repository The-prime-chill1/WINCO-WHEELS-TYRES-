import { motion } from 'framer-motion';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { imageUrl } from '../utils/assets';
import { publicSiteUrl, siteName } from '../data/business';
import { canonicalUrl, defaultImage, defaultImageAlt } from '../data/metadata';
import { useInteractive } from '../utils/interactive';

export function Reveal({ children, className, delay = 0 }) {
  const interactive = useInteractive();
  return <motion.div className={className} initial={interactive ? { opacity: 0, y: 18 } : false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: .48, delay }}>{children}</motion.div>;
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

export function PageMetadata({ title, description, image = defaultImage, imageAlt = defaultImageAlt, noIndex = false }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const siteUrl = import.meta.env.WINCO_SITE_URL || publicSiteUrl;
    const fullTitle = `${title} | ${siteName}`;
    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', new URL(imageUrl(image), siteUrl).href);
    setMeta('property', 'og:image:alt', imageAlt);
    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (noIndex) {
      canonical?.remove();
      document.head.querySelector('meta[property="og:url"]')?.remove();
      setMeta('name', 'robots', 'noindex');
    } else {
      document.head.querySelector('meta[name="robots"]')?.remove();
      const url = canonicalUrl(`${import.meta.env.BASE_URL}${pathname.slice(1)}`, siteUrl);
      setMeta('property', 'og:url', url);
      const link = canonical ?? document.createElement('link');
      link.rel = 'canonical';
      link.href = url;
      if (!canonical) document.head.append(link);
    }
  }, [title, description, image, imageAlt, noIndex, pathname]);
  return null;
}
