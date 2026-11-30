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
          <p>New tyres, wheels, rims, accessories and workshop equipment for bicycles through heavy machinery.</p>
        </div>
        <div className="footer-contact">
          <h2>Talk to WINCO</h2>
          <address>
            <a className="footer-whatsapp" href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true" /> Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={phoneHref}><Phone size={16} aria-hidden="true" /> {phoneDisplay}</a>
            <a href={`mailto:${businessEmail}`}><Mail size={16} aria-hidden="true" /> {businessEmail}</a>
          </address>
        </div>
        <div className="footer-navs">
          <nav className="footer-column" aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <ul>{navigation.map(({ label, to }) => <li key={to}><Link to={to}>{label}</Link></li>)}</ul>
          </nav>
          <nav className="footer-column" aria-labelledby="footer-catalogue">
            <h2 id="footer-catalogue">Catalogue</h2>
            <ul>{departments.map(({ id, name }) => <li key={id}><Link to={`/products?department=${id}`}>{name}</Link></li>)}</ul>
          </nav>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} WINCO WHEELS &amp; TYRES</span>
        <a href="https://chilltechltd.com" target="_blank" rel="noreferrer">Built and powered by <strong>chilltechltd.com</strong> <ArrowUpRight size={14} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
