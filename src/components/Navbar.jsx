import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, MessageCircle, Phone, Search, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { imageUrl } from '../utils/assets';
import { useInteractive } from '../utils/interactive';
import { businessEmail, phoneDisplay, phoneHref, whatsappLink } from '../utils/whatsapp';
import { DepartmentLinks, NavSearch } from './NavPanels';

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

const panelMotion = {
  initial: { opacity: 0, y: -5 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -5 },
  transition: { duration: .16, ease: 'easeOut' },
};

export function Wordmark({ onClick }) {
  return (
    <Link className="wordmark" to="/" onClick={onClick} aria-label="WINCO Wheels & Tyres home">
      <img src={imageUrl('winco-mark.webp')} width="43" height="43" alt="" />
      <span><strong>WINCO</strong><small>WHEELS &amp; TYRES</small></span>
    </Link>
  );
}

function WhatsAppLink({ onClick }) {
  return (
    <a className="button button-primary nav-enquire" href={whatsappLink()} target="_blank" rel="noreferrer" onClick={onClick}>
      <MessageCircle size={18} aria-hidden="true" /> WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export default function Navbar() {
  const interactive = useInteractive();
  const [panel, setPanel] = useState(null);
  const headerRef = useRef(null);
  const searchRef = useRef(null);
  const productTrigger = useRef(null);
  const searchTrigger = useRef(null);
  const { key, pathname, search } = useLocation();
  const activeDepartment = pathname === '/products' ? new URLSearchParams(search).get('department') : null;

  function close() { setPanel(null); }
  function toggle(name) { setPanel((current) => current === name ? null : name); }

  useEffect(() => { setPanel(null); }, [key]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 901px)');
    const closeResponsiveMenu = () => setPanel(null);
    desktop.addEventListener('change', closeResponsiveMenu);
    return () => desktop.removeEventListener('change', closeResponsiveMenu);
  }, []);

  useEffect(() => {
    if (!panel) return undefined;
    if (panel === 'search') searchRef.current?.focus();

    function handlePointer(event) {
      const region = headerRef.current?.querySelector(`[data-nav-region="${panel}"]`);
      if (!region?.contains(event.target)) setPanel(null);
    }

    function handleEscape(event) {
      if (event.key !== 'Escape') return;
      setPanel(null);
      const trigger = { departments: productTrigger, search: searchTrigger }[panel];
      trigger?.current?.focus();
    }

    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [panel]);

  return (
    <header className="site-header" ref={headerRef} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
    }}>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span className="utility-range"><i aria-hidden="true" /> TYRES, WHEELS &amp; WORKSHOP EQUIPMENT</span>
          <div className="utility-links">
            <a className="utility-email" href={`mailto:${businessEmail}`} aria-label={`Email WINCO at ${businessEmail}`}><Mail size={13} aria-hidden="true" /> Email WINCO</a>
            <a href={phoneHref}><Phone size={13} aria-hidden="true" /> {phoneDisplay}</a>
          </div>
        </div>
      </div>
      <div className="container nav-inner">
        <Wordmark onClick={close} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(({ label, to }) => to === '/products' ? (
            <div className="nav-product" key={to} data-nav-region="departments">
              <NavLink to={to} onClick={close}>{label}</NavLink>
              {interactive && <button type="button" ref={productTrigger} className="nav-disclosure" aria-label="Browse product departments" aria-expanded={panel === 'departments'} aria-controls="nav-department-panel" onClick={() => toggle('departments')}>
                <ChevronDown size={16} aria-hidden="true" />
              </button>}
              <AnimatePresence>
                {panel === 'departments' && <motion.div id="nav-department-panel" className="nav-panel department-panel" {...panelMotion}>
                  <div className="nav-panel-header"><h2>Product departments</h2><Link className="text-link" to="/products" onClick={close}>Browse all <ArrowRight size={16} aria-hidden="true" /></Link></div>
                  <DepartmentLinks activeDepartment={activeDepartment} onSelect={close} />
                </motion.div>}
              </AnimatePresence>
            </div>
          ) : <NavLink key={to} to={to} end onClick={close}>{label}</NavLink>)}
        </nav>
        <div className="nav-actions">
          <div className="nav-search-control" data-nav-region="search">
            {interactive ? <button type="button" ref={searchTrigger} className="nav-search" aria-label={panel === 'search' ? 'Close search' : 'Search products'} aria-expanded={panel === 'search'} aria-controls="nav-search-panel" onClick={() => toggle('search')}>
              {panel === 'search' ? <X size={19} aria-hidden="true" /> : <Search size={19} aria-hidden="true" />} <span>Search</span>
            </button> : <Link className="nav-search" to="/products#search"><Search size={19} aria-hidden="true" /> Catalogue</Link>}
            <AnimatePresence>
              {panel === 'search' && <motion.div id="nav-search-panel" className="nav-panel search-panel" {...panelMotion}><NavSearch onSelect={close} inputRef={searchRef} /></motion.div>}
            </AnimatePresence>
          </div>
          <WhatsAppLink onClick={close} />
        </div>
      </div>
    </header>
  );
}
