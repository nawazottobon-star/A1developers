import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Landmark, ZoomIn } from 'lucide-react';

export default function Hero({ ready, onBookVisit, onZoom }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  return (
    <section className="hero" id="hero" ref={ref}>
      <div className="container hero-grid">
        <div>
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            whileHover={{ scale: 1.03, y: -1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.span
              className="live-dot"
              animate={{ scale: [1, 1.35, 1], opacity: [1, 0.65, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <span>9 Exclusive Villa Plots · Commercial Zone, Anantapur</span>
          </motion.div>

          <motion.h1
            className="display"
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            A home that <span className="marker-cotton">fits your pockets</span> and fills your{' '}
            <span className="marker-mango">heart.</span>
          </motion.h1>

          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            YMS Residency by A1 Infra Developers brings nine architectural G+1 luxury villas to R.T.O.
            Office Road, bordered by 30-foot wide roads on three sides.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="btn-primary" type="button" onClick={() => onBookVisit()}>
              <span>Schedule Private Tour</span>
              <ArrowUpRight size={16} />
            </button>
            <a className="btn-cotton" href="#masterplan">
              <span>Explore 9 Plots</span>
            </a>
          </motion.div>

          <div className="hero-kpis">
            <div className="kpi-box">
              <b>155–256.5</b>
              <span>Sq.Yd Plot Range</span>
            </div>
            <div className="kpi-box">
              <b>2,300–3,000</b>
              <span>SFT Built-Up</span>
            </div>
            <div className="kpi-box">
              <b>30′ × 3</b>
              <span>Wide Road Sides</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <motion.div
            className="hero-frame"
            onClick={() => onZoom('/assets/row-villas-4k.jpg', 'YMS Residency — Street Elevation')}
            initial={{ clipPath: 'inset(12% 0% 12% 0% round 20px)', opacity: 0 }}
            animate={ready ? { clipPath: 'inset(0% 0% 0% 0% round 20px)', opacity: 1 } : {}}
            transition={{ duration: 0.95, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src="/assets/row-villas-4k.jpg"
              alt="YMS Residency Row Villas Elevation"
              style={{ y: imgY, scale: imgScale }}
            />
            <motion.div
              className="canvas-badge"
              whileHover={{ scale: 1.06, y: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            >
              <ZoomIn size={15} color="#8cff1a" />
              <span>Click to view</span>
            </motion.div>
          </motion.div>
          <motion.div
            className="hero-loan-seal"
            initial={{ opacity: 0, y: -10, rotate: -3 }}
            animate={ready ? { opacity: 1, y: 0, rotate: 0 } : {}}
            whileHover={{ y: -3, rotate: -2, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 280, damping: 18, delay: 0.35 }}
          >
            <Landmark size={15} />
            <span>BANK LOAN AVAILABLE</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
