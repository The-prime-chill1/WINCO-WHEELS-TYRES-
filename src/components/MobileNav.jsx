import { Home, Info, Mail, Package, Search } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const items = [
  { label: 'Home', to: '/', Icon: Home },
  { label: 'Products', to: '/products', Icon: Package },
  { label: 'Search', to: '/products#search', Icon: Search },
  { label: 'About', to: '/about', Icon: Info },
  { label: 'Contact', to: '/contact', Icon: Mail },
];

export default function MobileNav() {
  const { pathname, hash, search } = useLocation();
  const atSearch = pathname === '/products' && hash === '#search';

  return (
    <nav className="mobile-dock" aria-label="Mobile navigation">
      <ul>
        {items.map(({ label, to, Icon }) => {
          const isSearch = label === 'Search';
          const active = isSearch ? atSearch : to === '/products'
            ? pathname.startsWith('/products') && !atSearch : pathname === to;
          const destination = isSearch && pathname === '/products' ? `/products${search}#search` : to;

          return (
            <li key={to}>
              <Link to={destination} className={isSearch ? 'dock-search' : undefined} aria-current={active ? 'page' : undefined} onClick={isSearch && atSearch ? (event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                const input = document.getElementById('search');
                input?.scrollIntoView();
                input?.focus({ preventScroll: true });
              } : undefined}>
                <span className="dock-icon"><Icon size={20} strokeWidth={1.85} aria-hidden="true" /></span>
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
