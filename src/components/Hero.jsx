import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { imageUrl } from '../utils/assets';
import { useInteractive } from '../utils/interactive';

const sequence = { animate: { transition: { staggerChildren: .085, delayChildren: .08 } } };
const entrance = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0, transition: { duration: .55, ease: [.2, .65, .3, 1] } } };

export default function Hero() {
  const interactive = useInteractive();
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-image"><motion.img src={imageUrl('hero.webp')} srcSet={`${imageUrl('hero-small.webp')} 760w, ${imageUrl('hero.webp')} 1650w`} sizes="(max-width: 780px) 100vw, 76vw" alt="Stacked automotive and industrial tyres with heavy tread" fetchPriority="high" initial={interactive ? { scale: 1.035 } : false} animate={{ scale: 1 }} transition={{ duration: 1.25 }} /></div>
      <div className="container hero-inner">
        <motion.div className="hero-content" variants={sequence} initial={interactive ? 'initial' : false} animate="animate">
          <motion.p variants={entrance} className="eyebrow eyebrow-light">WINCO WHEELS &amp; TYRES</motion.p>
          <motion.h1 variants={entrance} id="hero-title">From bicycles to<br />heavy machinery<span>.</span></motion.h1>
          <motion.p variants={entrance} className="hero-description">Your trusted destination for tyres, wheels, rims, accessories and professional tyre-service equipment. Whatever you drive or operate, WINCO has solutions built to keep you moving.</motion.p>
          <motion.div variants={entrance} className="button-row">
            <Link className="button button-primary" to="/products">Explore Products <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link className="button button-outline-light" to="/contact">Contact WINCO <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </motion.div>
        </motion.div>
        <a href="#finder" className="hero-scroll" aria-label="Scroll to product finder"><ArrowDown size={19} aria-hidden="true" /></a>
      </div>
    </section>
  );
}
