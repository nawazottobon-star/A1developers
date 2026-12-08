import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { CalendarCheck } from 'lucide-react';

export default function Navbar({ onBookVisit }) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a className="brand" href="#hero">
          <span className="brand-logo">
            <img src="/assets/yms-logo.png" alt="YMS Residency Logo" />
          </span>
          <span>
            <b className="brand-name">A1 Infra Developers</b>
            <span className="brand-sub">YMS Residency · Anantapur</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#villas">Villas</a>
          <a href="#masterplan">Masterplan</a>
          <a href="#plans">Floor Plans</a>
          <a href="#specs">Specs</a>
          <a href="#location">Location</a>
        </nav>

        <button className="btn-primary" type="button" onClick={() => onBookVisit()}>
          <span className="live-dot" />
          <span>Book a Visit</span>
          <CalendarCheck size={16} />
        </button>
      </div>
      <motion.div className="nav-progress" style={{ scaleX }} />
    </header>
  );
}
