import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  CheckCircle2,
  DoorOpen,
  Grid2x2,
  Layers,
  Maximize2,
  Paintbrush,
  UtensilsCrossed,
  Zap,
  ZoomIn
} from 'lucide-react';
import { SPECIFICATIONS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

const ICONS = {
  Building2,
  Layers,
  Grid2x2,
  DoorOpen,
  Maximize2,
  Zap,
  UtensilsCrossed,
  Paintbrush
};

export default function Specifications({ onZoom }) {
  const [activeId, setActiveId] = useState(SPECIFICATIONS[0].id);
  const activeIndex = SPECIFICATIONS.findIndex(s => s.id === activeId);
  const current = SPECIFICATIONS[activeIndex] || SPECIFICATIONS[0];
  const ActiveIcon = ICONS[current.icon] || Building2;

  return (
    <section className="sec" id="specs" style={{ background: 'var(--bg-muted)' }}>
      <div className="container">
        <div className="sec-head">
          <div>
            <SectionKicker num="05" label="Materiality & Engineering" />
            <h2 className="display" style={{ marginTop: '12px' }}>
              Built to <span className="marker-cotton">outlast</span> trends.
            </h2>
          </div>
          <motion.div
            className="facing-note"
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 320, damping: 20 }}
          >
            <CheckCircle2 size={18} />
            <span>Verified Brands &amp; Structural Standards</span>
          </motion.div>
        </div>

        <div className="specs-layout">
          <div className="spec-list" role="tablist" aria-label="Villa specifications">
            {SPECIFICATIONS.map((item, idx) => {
              const Icon = ICONS[item.icon] || Building2;
              const isOn = item.id === activeId;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isOn}
                  className={`spec-row ${isOn ? 'active' : ''}`}
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <span className="spec-row-left">
                    <span className="spec-icon-box">
                      <Icon size={20} strokeWidth={1.85} />
                    </span>
                    <span>{item.title}</span>
                  </span>
                  <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.7 }}>
                    0{idx + 1}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="spec-detail"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="spec-detail-head">
                <motion.div
                  className="spec-graphic-crest"
                  initial={{ rotate: -8, scale: 0.85 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                >
                  <ActiveIcon size={32} strokeWidth={1.65} />
                </motion.div>
                <motion.div
                  className="mono spec-counter"
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  0{activeIndex + 1} / 0{SPECIFICATIONS.length}
                </motion.div>
              </div>

              <div
                className="spec-visual"
                onClick={() => onZoom?.(current.image, `${current.title} — ${current.imageCaption}`)}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onZoom?.(current.image, `${current.title} — ${current.imageCaption}`)}
              >
                <img src={current.image} alt={current.imageCaption} />
                <div className="spec-visual-bar">
                  <span>{current.imageCaption}</span>
                  <span className="canvas-badge-inline">
                    <ZoomIn size={13} color="#8cff1a" />
                    <span>Click to view</span>
                  </span>
                </div>
              </div>

              <h3>{current.title}</h3>
              <p>{current.summary}</p>
              <div className="spec-tags">
                {current.tags.map((tag, i) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -2, backgroundColor: '#ffb000' }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
