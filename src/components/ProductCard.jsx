import { motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '../utils/assets';
import { productEnquiry } from '../utils/whatsapp';
import { sizeMentioned } from '../utils/search';

export default function ProductCard({ product, selectedSize, query = '' }) {
  const { id, name, categoryName, brand, demo, sizes, images, department } = product;
  const image = images[0];
  const size = sizeMentioned(sizes, selectedSize || query);
  const detailPath = `/products/${id}`;
  const href = size ? `${detailPath}?${new URLSearchParams({ size })}` : detailPath;

  return (
    <motion.article className="product-card" whileHover={{ y: -4 }} transition={{ duration: .22 }}>
      <Link to={href} className="product-image" tabIndex={-1} aria-label={name}>
        <img src={imageUrl(image.src)} alt={image.alt} loading="lazy" decoding="async" />
        {demo && <span className="product-badge">Catalogue example</span>}
      </Link>
      <div className="product-card-body">
        <p className="product-category">{categoryName}{brand && ` · ${brand}`}</p>
        <h3><Link to={href}>{name}</Link></h3>
        {sizes.length > 0 && <ul className="card-sizes" aria-label={demo ? 'Example sizes' : 'Sizes'}>
          {sizes.map((value) => <li key={value}><Link to={`${detailPath}?${new URLSearchParams({ size: value })}`} className={value === size ? 'matched-size' : undefined} aria-label={`${name}, ${value}`}>{value}</Link></li>)}
        </ul>}
        <div className="card-actions">
          <Link to={href} className="text-link">View details <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <a className="icon-button card-enquiry" href={productEnquiry(product, { size: department === 'tyres' ? size : undefined })} aria-label={`Enquire about ${name} on WhatsApp`} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </motion.article>
  );
}
