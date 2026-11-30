import { ArrowLink, PageMetadata } from '../components/Ui';
import { pageInfo } from '../data/metadata';

export default function NotFound() {
  return (
    <section className="section not-found">
      <PageMetadata {...pageInfo.missing} />
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1>Page not found.</h1>
        <p>Check the address or continue to the product catalogue.</p>
        <ArrowLink to="/products" className="button button-primary">Explore Products</ArrowLink>
      </div>
    </section>
  );
}
