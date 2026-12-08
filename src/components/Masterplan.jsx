import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Ruler } from 'lucide-react';
import { PLOTS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

export default function Masterplan({ onBookVisit, onZoom }) {
  const [selectedId, setSelectedId] = useState(7);
  const plot = PLOTS.find(p => p.id === selectedId) || PLOTS[6];

  return (
    <section className="sec sec-dark" id="masterplan">
      <div className="container">
        <div className="sec-head">
          <div>
            <SectionKicker num="02" label="Interactive Site Layout Plan" light />
            <h2 className="display" style={{ marginTop: '12px' }}>
              Nine plots, <em style={{ color: '#ffb000' }}>three 30′ wide roads.</em>
            </h2>
          </div>
          <button
            type="button"
            className="btn-cotton"
            onClick={() => onZoom('/assets/site-layout-4k.jpg', 'YMS Residency — 9-Plot Masterplan')}
          >
            <Ruler size={15} />
            <span>Click to view full plan</span>
          </button>
        </div>

        <div className="master-grid">
          <motion.div
            className="map-board"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/assets/site-layout-4k.jpg" alt="YMS Residency 9-plot site layout plan" />
            {PLOTS.map(p => (
              <button
                key={p.id}
                type="button"
                className={`plot-pin ${p.id === selectedId ? 'active' : ''}`}
                style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
                onClick={() => setSelectedId(p.id)}
                aria-label={`Select Plot ${p.id}`}
              >
                {p.id}
              </button>
            ))}
          </motion.div>

          <div className="plot-dossier">
            <div className="plot-badge-row">
              <motion.span
                key={plot.tag + plot.id}
                className="plot-tag"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {plot.tag}
              </motion.span>
              <span className="plot-avail">
                <motion.span
                  className="live-dot"
                  animate={{ scale: [1, 1.35, 1], opacity: [1, 0.55, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span>PLOT READY</span>
              </span>
            </div>

            <h3>Plot {plot.id}</h3>
            <div className="mono" style={{ fontSize: '0.78rem', color: '#f6c2d9', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} />
              <span>{plot.road}</span>
            </div>

            <div className="plot-metrics">
              <div className="plot-metric">
                <span>Dimensions</span>
                <b>{plot.dims}</b>
              </div>
              <div className="plot-metric">
                <span>Plot Area</span>
                <b>{plot.area} Sq.Yd</b>
              </div>
              <div className="plot-metric">
                <span>Built-Up</span>
                <b>{plot.built.toLocaleString()} SFT</b>
              </div>
            </div>

            <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'rgba(247,245,240,0.55)', marginTop: '22px' }}>
              Quick Plot Matrix (1 – 9)
            </div>
            <div className="plot-matrix">
              {PLOTS.map(p => (
                <button
                  key={p.id}
                  type="button"
                  className={`plot-chip ${p.id === selectedId ? 'active' : ''}`}
                  onClick={() => setSelectedId(p.id)}
                >
                  <b>Plot {p.id}</b>
                  <span>{p.area} Sq.Yd · {p.built}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="btn-cotton"
              style={{ width: '100%', justifyContent: 'center', marginTop: '22px' }}
              onClick={() => onBookVisit(plot.id)}
            >
              <span>Enquire About Plot {plot.id}</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
