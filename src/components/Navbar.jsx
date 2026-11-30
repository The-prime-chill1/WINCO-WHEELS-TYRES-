import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, Search, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { imageUrl } from '../utils/assets';
import { phoneDisplay, phoneHref, whatsappLink } from '../utils/whatsapp';

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

export function Wordmark() {
  return (
    <Link className="wordmark" to="/" aria-label="WINCO Wheels & Tyres home">
      <img src={imageUrl('winco-mark.webp')} width="43" height="43" alt="" />
      <span><strong>WINCO</strong><small>WHEELS &amp; TYRES</small></span>
    </Link>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        document.getElementById('menu-trigger')?.focus();
      }
    }}>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span><i />TYRES, WHEELS &amp; WORKSHOP EQUIPMENT</span>
          <a href={phoneHref}><Phone size={13} aria-hidden="true" /><span>{phoneDisplay}</span></a>
        </div>
      </div>
      <div className="container nav-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, to }) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
        <div className="nav-actions">
          <Link className="icon-button nav-search" to="/products#search" aria-label="Search products"><Search size={20} /></Link>
          <a className="button button-primary nav-enquire" href={whatsappLink()} target="_blank" rel="noreferrer">Get in Touch <ArrowUpRight size={16} aria-hidden="true" /></a>
          <button type="button" id="menu-trigger" className="icon-button mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .18 }}>
            {navigation.map(({ label, to }) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
            <a className="button button-primary" href={whatsappLink()} target="_blank" rel="noreferrer">Get in Touch <ArrowUpRight size={16} aria-hidden="true" /></a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
