import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Footer from '../components/Footer';
import MobileNav from '../components/MobileNav';
import Navbar from '../components/Navbar';
import WhatsAppButton from '../components/WhatsAppButton';
import { useInteractive } from '../utils/interactive';

export default function MainLayout() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const interactive = useInteractive();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const pageChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      target?.scrollIntoView();
      target?.focus({ preventScroll: true });
    } else if (pageChanged && navigationType !== 'POP') {
      window.scrollTo(0, 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [pathname, hash, navigationType]);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <motion.main id="main-content" tabIndex={-1} key={pathname} initial={interactive ? { opacity: .7 } : false} animate={{ opacity: 1 }} transition={{ duration: .25 }}>
        <Outlet />
      </motion.main>
      <Footer />
      <MobileNav />
      <WhatsAppButton />
    </>
  );
}
