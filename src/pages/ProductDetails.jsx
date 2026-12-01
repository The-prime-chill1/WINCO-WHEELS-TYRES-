import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { useParams, useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { ArrowLink, Breadcrumbs, PageMetadata, SectionHeading } from '../components/Ui';
import { products, productsById } from '../data/catalogue';
import { departments } from '../data/categories';
import { rimFields } from '../data/wheels';
import { imageUrl } from '../utils/assets';
import { phoneHref, productEnquiry } from '../utils/whatsapp';
import NotFound from './NotFound';
import { productMetadata } from '../data/metadata';
import { useInteractive } from '../utils/interactive';

function Details({ product, requestedSize }) {
  const interactive = useInteractive();
  const [size, setSize] = useState(product.sizes.includes(requestedSize) ? requestedSize : '');
  const [imageIndex, setImageIndex] = useState(0);
  const [rimRequest, setRimRequest] = useState({});
  const { categoryName, department, name, demo, images, brand, sizes, description, applications, specifications, compatibility, features } = product;
  const departmentName = departments.find(({ id }) => id === department).name;
  const image = images[imageIndex];
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  const isRim = department === 'wheels';
  const specs = isRim ? rimFields : Object.keys(specifications).map((field) => [field, field]);
  const selectedRimSpecs = rimFields.map(([id, label]) => [label, rimRequest[id] || specifications[id] || (id === 'compatibility' ? compatibility.join(', ') : '')]);
  const enquiry = productEnquiry(product, { size: department === 'tyres' ? size : undefined, rimSpecs: selectedRimSpecs });

  return (
    <>
      <PageMetadata {...productMetadata(product)} />
      <section className="detail-section">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Products', to: '/products' }, { label: departmentName, to: `/products?department=${department}` }, { label: name }]} />
          <div className="detail-grid">
            <div>
              <div className="detail-image">
                <AnimatePresence initial={false} mode="wait"><motion.img key={image.src} src={imageUrl(image.src)} alt={image.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .18 }} /></AnimatePresence>
                {demo && <span className="product-badge">Illustrative photo</span>}
              </div>
              {interactive && images.length > 1 && <div className="detail-thumbnails">{images.map(({ src, alt }, index) => <button type="button" key={src} aria-label={`View ${alt}`} aria-pressed={index === imageIndex} onClick={() => setImageIndex(index)}><img src={imageUrl(src)} alt="" loading="lazy" /></button>)}</div>}
            </div>
            <div className="detail-overview">
              <p className="eyebrow">{categoryName}</p>
              <h1>{name}</h1>
              {demo && <p className="demo-notice">Catalogue example. Confirm the exact product, fitment and availability with WINCO.</p>}
              <p>{description}</p>
              <dl className="quick-specs"><div><dt>Condition</dt><dd>New</dd></div><div><dt>Brand</dt><dd>{brand || 'To be confirmed'}</dd></div><div><dt>Product type</dt><dd>{product.type}</dd></div></dl>
              {sizes.length > 0 && <div className="size-picker" role="group" aria-labelledby="size-label">
                <h2 id="size-label">{demo ? 'Example sizes' : 'Sizes'}</h2>
                {interactive ? <>
                  <div>{sizes.map((value) => <button key={value} type="button" aria-pressed={value === size} onClick={() => setSize(value === size ? '' : value)}>{value}</button>)}</div>
                  <p aria-live="polite">{size ? `Selected for enquiry: ${size}` : 'Select a size to include it in your enquiry.'}</p>
                </> : <ul className="application-list">
                  {sizes.map((value) => <li key={value}>{department === 'tyres' ? <a href={productEnquiry(product, { size: value })} target="_blank" rel="noreferrer" aria-label={`Enquire on WhatsApp about size ${value}`}>{value}</a> : value}</li>)}
                </ul>}
              </div>}
              {interactive && isRim && <details className="rim-request">
                <summary>Add your rim specifications</summary>
                <div>{rimFields.map(([id, label]) => <label key={id}>{label}<input value={rimRequest[id] || ''} maxLength={100} onChange={(event) => setRimRequest({ ...rimRequest, [id]: event.target.value })} /></label>)}</div>
              </details>}
              <div className="button-row">
                <a className="button button-primary" href={enquiry} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" /> Request Enquiry <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a className="button button-outline" href={phoneHref}><Phone size={16} aria-hidden="true" /> Call Now</a>
              </div>
            </div>
          </div>
          <div className="detail-info">
            <div className="specification-panel"><h2>Technical specifications</h2>
              {specs.length ? <dl>{specs.map(([id, label]) => <div key={id}><dt>{label}</dt><dd>{specifications[id] || (id === 'compatibility' && compatibility.join(', ')) || 'Confirm with WINCO'}</dd></div>)}</dl> : <p>Ask WINCO for the specification sheet for the exact product.</p>}
            </div>
            <div className="specification-panel"><h2>Applications</h2><ul className="application-list">{applications.map((application) => <li key={application}>{application}</li>)}</ul>
              {compatibility.length > 0 && !isRim && <p>Compatibility: {compatibility.join(', ')}</p>}
              <h2>Product features</h2>
              {features.length ? <ul className="feature-list">{features.map((feature) => <li key={feature}>{feature}</li>)}</ul> : <p>Ask WINCO about features for your chosen model and application.</p>}
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && <section className="section featured-section">
        <div className="container">
          <SectionHeading title="Related products"><ArrowLink to={`/products?department=${department}&category=${product.category}`}>View category</ArrowLink></SectionHeading>
          <div className="product-grid featured-grid">{related.map((item) => <ProductCard product={item} key={item.id} />)}</div>
        </div>
      </section>}
    </>
  );
}

export default function ProductDetails() {
  const { productId } = useParams();
  const [params] = useSearchParams();
  const product = productsById.get(productId);
  return product ? <Details key={`${productId}:${params.get('size') ?? ''}`} product={product} requestedSize={params.get('size')} /> : <NotFound />;
}
