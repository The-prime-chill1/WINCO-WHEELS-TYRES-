import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Breadcrumbs, PageMetadata, Reveal } from '../components/Ui';
import { businessEmail, businessName, phoneDisplay, phoneHref, whatsappLink } from '../utils/whatsapp';
import { pageInfo } from '../data/metadata';
import { useInteractive } from '../utils/interactive';

export default function Contact() {
  const interactive = useInteractive();
  function submitEnquiry(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [`Hello ${businessName}, I would like to make an enquiry.`, `Name: ${String(data.get('name')).trim()}`, `Interested in: ${String(data.get('product')).trim()}`, String(data.get('details')).trim()].filter(Boolean).join('\n');
    window.location.assign(whatsappLink(message));
  }

  return (
    <>
      <PageMetadata {...pageInfo.contact} />
      <section className="page-banner contact-page-banner">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <p className="eyebrow eyebrow-light">Product and business enquiries</p>
          <h1>Contact WINCO<span>.</span></h1>
          <p>Ask about availability, specifications, pricing or an application you need to match.</p>
        </div>
      </section>
      <section className="section contact-page-section">
        <div className="container contact-layout">
          <Reveal>
            <h2>Talk to us directly.</h2>
            <div className="contact-methods">
              <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={25} aria-hidden="true" /><span><strong>WhatsApp</strong><small>{phoneDisplay}</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>
              <a href={phoneHref}><Phone size={23} aria-hidden="true" /><span><strong>Call Now</strong><small>{phoneDisplay}</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>
              {businessEmail && <a href={`mailto:${businessEmail}`}><Mail size={24} aria-hidden="true" /><span><strong>Email</strong><small>{businessEmail}</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>}
            </div>
          </Reveal>
          {interactive && <Reveal className="enquiry-panel">
            <h2>Prepare a WhatsApp enquiry.</h2>
            <p>Your message opens in WhatsApp, where you can review it and attach a photo.</p>
            <form onSubmit={submitEnquiry}>
              <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Product or equipment<input name="product" required maxLength={150} placeholder="e.g. Wheel loader tyres, 23.5 R25" /></label>
              <label>Enquiry details <span>(optional)</span><textarea name="details" rows="4" maxLength={1000} placeholder="Include tyre size, wheel markings, quantity or equipment model." /></label>
              <button type="submit" className="button button-primary"><MessageCircle size={19} aria-hidden="true" /> Open WhatsApp <ArrowUpRight size={17} aria-hidden="true" /></button>
            </form>
          </Reveal>}
        </div>
      </section>
    </>
  );
}
