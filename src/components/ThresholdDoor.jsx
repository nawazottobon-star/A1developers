import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, DoorOpen, Maximize, Sparkles, ZoomIn } from 'lucide-react';
import SectionKicker from './SectionKicker';

export default function ThresholdDoor({ onZoom }) {
  const ref = useRef(null);
  const [manualOpen, setManualOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const scrollRotate = useTransform(scrollYProgress, [0.22, 0.58], [0, -104]);
  const lightOpacity = useTransform(scrollYProgress, [0.24, 0.6], [0.15, 0.95]);
  const innerScale = useTransform(scrollYProgress, [0.22, 0.72], [1.08, 1]);

  return (
    <section className="door-sec" ref={ref}>
      <div className="container door-grid">
        <div className="door-copy">
          <SectionKicker num="03" label="Grand Threshold" light />
          <h2 className="display" style={{ marginTop: '12px' }}>
            Step <em style={{ color: '#ffb000' }}>inside.</em>
          </h2>
          <p>
            Every residence opens through an 8-foot solid teak main door into 11′6″ clear floor volumes
            and seamless vitrified stone living spaces.
          </p>

          <div className="door-feature-list">
            <div className="door-feature">
              <div className="door-feature-ico">
                <DoorOpen size={24} strokeWidth={1.75} />
              </div>
              <div>
                <b>8′0″ Solid Teak Portal</b>
                <span>Teakwood frame &amp; shutter with Godrej / Europa security locks</span>
              </div>
            </div>
            <div className="door-feature">
              <div className="door-feature-ico">
                <Maximize size={24} strokeWidth={1.75} />
              </div>
              <div>
                <b>11′6″ Clear Floor Height</b>
                <span>Generous vertical volume for natural cross-ventilation &amp; daylight</span>
              </div>
            </div>
            <div className="door-feature">
              <div className="door-feature-ico">
                <Sparkles size={24} strokeWidth={1.75} />
              </div>
              <div>
                <b>600 × 1200 mm Vitrified Flooring</b>
                <span>Large-format stone-tone tiles throughout living, dining &amp; bedrooms</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
            <button
              type="button"
              className="btn-cotton"
              onClick={() => setManualOpen(prev => !prev)}
            >
              <DoorOpen size={16} />
              <span>{manualOpen ? 'Close Teak Door' : 'Swing Door Open'}</span>
            </button>
            <a className="btn-outline-light" href="#plans">
              <span>Explore Floor Plans</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="door-stage">
          <div className="portal-wall">
            <div className="portal-surround">
              <div className="portal-transom mono">YMS RESIDENCY · TEAKWOOD ENTRY · PLOT 7 &amp; 8</div>
              <div
                className="door-frame"
                onClick={() => onZoom('/assets/east-ground-4k.jpg', 'Plot 7 & 8 — East-Facing Ground Floor Plan')}
                role="button"
                tabIndex={0}
                onKeyDown={e => e.key === 'Enter' && onZoom('/assets/east-ground-4k.jpg', 'Plot 7 & 8 — East-Facing Ground Floor Plan')}
              >
                <motion.div
                  className="door-interior"
                  style={{
                    backgroundImage: "url('/assets/east-ground-4k.jpg')",
                    scale: innerScale
                  }}
                >
                  <div className="door-interior-veil" />
                  <div className="canvas-badge" style={{ top: 'auto', bottom: '14px', right: '14px' }}>
                    <ZoomIn size={14} color="#8cff1a" />
                    <span>Click to view</span>
                  </div>
                </motion.div>

                <motion.div
                  className="door-leaf"
                  animate={manualOpen ? { rotateY: -104 } : undefined}
                  style={manualOpen ? undefined : { rotateY: scrollRotate }}
                  transition={{ type: 'spring', stiffness: 70, damping: 16 }}
                >
                  <div className="door-inlay" />
                  <span className="door-plaque">07 · 08</span>
                  <i className="door-handle" />
                </motion.div>
              </div>
            </div>
            <motion.div
              className="threshold-light-spill"
              style={{ opacity: manualOpen ? 1 : lightOpacity }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
