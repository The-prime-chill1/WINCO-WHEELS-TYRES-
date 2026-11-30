import { Boxes, Headset, ListChecks } from 'lucide-react';
import ContactSection from '../components/ContactSection';
import Industries from '../components/Industries';
import { ArrowLink, Breadcrumbs, PageMetadata, Reveal, SectionHeading } from '../components/Ui';
import { imageUrl } from '../utils/assets';
import { pageInfo } from '../data/metadata';

const commitments = [
  { Icon: Boxes, title: 'Product expertise', description: 'Our catalogue covers bicycle and motorcycle tyres, passenger and commercial vehicle fitments, industrial and off-the-road applications, and the tools used to service them.' },
  { Icon: ListChecks, title: 'Commitment to quality', description: 'We focus on the details that matter when sourcing a tyre or wheel, including dimensions, application, load requirements and fitment.' },
  { Icon: Headset, title: 'Direct customer service', description: 'Speak with WINCO about sizes, specifications, pricing and availability. For an equipment enquiry, include the model and how you intend to use it.' },
];

export default function About() {
  return (
    <>
      <PageMetadata {...pageInfo.about} />
      <section className="page-banner about-banner">
        <img src={imageUrl('warehouse.webp')} alt="Rows of tyres on storage racks" />
        <div className="container">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <p className="eyebrow eyebrow-light">WINCO WHEELS &amp; TYRES</p>
          <h1>From bicycles to<br />heavy machinery<span>.</span></h1>
          <p>A tyre and wheel supplier for individual drivers, automotive businesses, fleets and heavy-equipment operators.</p>
        </div>
      </section>
      <section className="section">
        <div className="container about-intro">
          <Reveal>
            <SectionHeading label="About WINCO" title="Tyres, wheels and the equipment to service them." />
            <p>WINCO WHEELS &amp; TYRES helps customers source new tyres, wheels, rims, accessories and professional tyre-service equipment. Our range spans everyday cycling and driving, commercial transport, farming, construction, industrial operations and mining.</p>
            <p>Tell us what you drive or operate and what you need. A sidewall photo, a marked size or the specifications of the wheel or machine can help us address your enquiry.</p>
            <ArrowLink to="/products" className="button button-primary">Explore the catalogue</ArrowLink>
          </Reveal>
          <Reveal className="about-photo"><img src={imageUrl('mining.webp')} alt="Heavy-duty wheel and tyre on a mining truck" loading="lazy" /></Reveal>
        </div>
      </section>
      <section className="section commitment-section">
        <div className="container">
          <Reveal><SectionHeading title="What you can discuss with WINCO." /></Reveal>
          <div className="commitment-grid">
            {commitments.map(({ Icon, title, description }) => <Reveal key={title} className="commitment-card"><Icon size={29} aria-hidden="true" /><h3>{title}</h3><p>{description}</p></Reveal>)}
          </div>
        </div>
      </section>
      <Industries />
      <ContactSection />
    </>
  );
}
