import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Compass, ZoomIn } from 'lucide-react';
import { VILLAS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

export default function VillaShowcase({ onZoom }) {
  const [active, setActive] = useState(0);
  const current = VILLAS[active];

  return (
    <section className="sec" id="villas">
      <div className="container">
        <div className="sec-head">
          <div>
            <SectionKicker num="01" label="East & West Orientations" />
            <h2 className="display" style={{ marginTop: '12px' }}>
              Choose your facing. <span className="marker-cotton">East or West.</span>
            </h2>
          </div>
          <motion.div
            className="facing-note"
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          >
            <Compass size={18} />
            <span>Explore the streetscape plus both Vastu-compliant villa designs</span>
          </motion.div>
        </div>

        <div className="villa-stage">
          <div>
            <div className="tab-stack" role="tablist" aria-label="Villa designs">
              {VILLAS.map((v, idx) => (
                <motion.button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={active === idx}
                  className={`tab-btn ${active === idx ? 'active' : ''}`}
                  onClick={() => setActive(idx)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>{v.label}</div>
                    <div style={{ fontSize: '0.78rem', color: '#52525b', marginTop: '2px' }}>
                      {v.highlights[0].v} · {v.highlights[1].v}
                    </div>
                  </div>
                  <span className="tab-num">{v.index}</span>
                </motion.button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                className="villa-details"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <h3>{current.title}</h3>
                <p>{current.subtitle}</p>
                <div className="villa-specs-mini">
                  {current.highlights.map(item => (
                    <div key={item.k}>
                      <span>{item.k}</span>
                      <b>{item.v}</b>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div
            className="villa-canvas"
            onClick={() => onZoom(current.image, current.caption)}
            role="button"
            tabIndex={0}
            onKeyDown={e => e.key === 'Enter' && onZoom(current.image, current.caption)}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.caption}
                initial={{ opacity: 0.35, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.35, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </AnimatePresence>
            <motion.div
              className="canvas-badge"
              whileHover={{ scale: 1.06, y: -2 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            >
              <ZoomIn size={14} color="#8cff1a" />
              <span>Click to view</span>
              <ArrowUpRight size={14} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
