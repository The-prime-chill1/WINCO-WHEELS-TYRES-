import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { departments } from '../data/categories';
import { businessEmail, phoneDisplay, phoneHref, whatsappLink } from '../utils/whatsapp';
import { navigation, Wordmark } from './Navbar';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Wordmark />
          <p>Tyres, wheels and equipment for everything from bicycles to heavy machinery.</p>
        </div>
        <div className="footer-column">
          <h2>Explore</h2>
          {navigation.map(({ label, to }) => <Link key={to} to={to}>{label}</Link>)}
        </div>
        <div className="footer-column">
          <h2>Departments</h2>
          {departments.map(({ id, name }) => <Link key={id} to={`/products?department=${id}`}>{name}</Link>)}
        </div>
        <div className="footer-column">
          <h2>Get in touch</h2>
          <a href={phoneHref}><Phone size={15} aria-hidden="true" /> {phoneDisplay}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={15} aria-hidden="true" /> WhatsApp <ArrowUpRight size={13} aria-hidden="true" /></a>
          {businessEmail && <a href={`mailto:${businessEmail}`}><Mail size={15} aria-hidden="true" /> {businessEmail}</a>}
        </div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} WINCO WHEELS &amp; TYRES</span><a href="https://chilltechltd.com" target="_blank" rel="noreferrer">Built and powered by chilltechltd.com <ArrowUpRight size={14} aria-hidden="true" /></a></div>
    </footer>
  );
}
