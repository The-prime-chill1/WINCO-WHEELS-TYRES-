import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { phoneHref, whatsappLink } from '../utils/whatsapp';

export default function ContactSection() {
  return (
    <section className="contact-banner" aria-labelledby="contact-banner-title">
      <div className="container contact-banner-inner">
        <div>
          <p className="eyebrow eyebrow-light">Talk to WINCO</p>
          <h2 id="contact-banner-title">What are you looking for?</h2>
          <p>Send us a size, a photo of the sidewall, or the equipment model for your enquiry.</p>
        </div>
        <div className="button-row">
          <a className="button button-light" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={19} aria-hidden="true" /> WhatsApp WINCO <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="button button-outline-light" href={phoneHref}><Phone size={16} aria-hidden="true" /> Call Now</a>
        </div>
      </div>
    </section>
  );
}
