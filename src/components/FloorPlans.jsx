import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Layers, ZoomIn } from 'lucide-react';
import { FLOOR_PLANS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

export default function FloorPlans({ onZoom }) {
  const [facing, setFacing] = useState('east');
  const plan = FLOOR_PLANS[facing];

  return (
    <section className="sec" id="plans">
      <div className="container">
        <div className="sec-head">
          <div>
            <SectionKicker num="04" label="Plot 7 & 8 Architectural Plans" />
            <h2 className="display" style={{ marginTop: '12px' }}>
              Every room, <span className="marker-mango">dimensioned.</span>
            </h2>
            <p style={{ marginTop: '12px', color: '#52525b', maxWidth: '58ch' }}>{plan.summary}</p>
          </div>

          <div className="switch-pill" role="tablist" aria-label="Floor plan facing">
            {['east', 'west'].map(key => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={facing === key}
                className="switch-btn"
                onClick={() => setFacing(key)}
              >
                {facing === key && (
                  <motion.span
                    layoutId="planSwitchPill"
                    className="switch-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                  />
                )}
                {key === 'east' ? 'East-Facing (Home Theater)' : 'West-Facing (Dual Balcony)'}
              </button>
            ))}
          </div>
        </div>

        <div className="rooms-grid">
          {plan.rooms.map((room, i) => (
            <motion.div
              className="room-card"
              key={room.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -2 }}
            >
              <div>
                <span>{room.name}</span>
                <b>{room.size}</b>
              </div>
              <span className="room-floor-tag">{room.floor}</span>
            </motion.div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={facing}
            className="plans-plates"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="plate-card">
              <div className="plate-head">
                <div>
                  <h3>Ground Floor</h3>
                  <span className="mono" style={{ fontSize: '0.72rem', color: '#52525b' }}>{plan.groundTitle}</span>
                </div>
                <Layers size={18} />
              </div>
              <div
                className="plate-img"
                onClick={() => onZoom(plan.groundImage, `${plan.label} · ${plan.groundTitle}`)}
              >
                <img src={plan.groundImage} alt={`${plan.label} Ground Floor Plan`} />
              </div>
              <div className="mono" style={{ fontSize: '0.72rem', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#52525b' }}>
                <ZoomIn size={14} /> Click to view full plan
              </div>
            </div>

            <div className="plate-card">
              <div className="plate-head">
                <div>
                  <h3>First Floor</h3>
                  <span className="mono" style={{ fontSize: '0.72rem', color: '#52525b' }}>{plan.firstTitle}</span>
                </div>
                <Film size={18} />
              </div>
              <div
                className="plate-img"
                onClick={() => onZoom(plan.firstImage, `${plan.label} · ${plan.firstTitle}`)}
              >
                <img src={plan.firstImage} alt={`${plan.label} First Floor Plan`} />
              </div>
              <div className="mono" style={{ fontSize: '0.72rem', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '6px', color: '#52525b' }}>
                <ZoomIn size={14} /> Click to view full plan
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
