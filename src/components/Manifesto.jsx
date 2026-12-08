import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HeartHandshake, ShieldCheck, ZoomIn } from 'lucide-react';
import SectionKicker from './SectionKicker';

export default function Manifesto({ onZoom }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%']);

  return (
    <section className="manifesto" ref={ref}>
      <div className="container manifesto-grid">
        <div>
          <SectionKicker label="Our Philosophy" />
          <p className="manifesto-text" style={{ marginTop: '14px' }}>
            Every villa at <span className="marker-mango">YMS Residency</span> is built around your family,
            your budget, and the way you actually live — with 30-foot roads on three sides, a commercial-zone
            address, and full <span className="marker-cotton">bank loan readiness.</span>
          </p>

          <div className="manifesto-pillars">
            <div className="pillar-item">
              <div className="pillar-icon">
                <HeartHandshake size={24} strokeWidth={1.75} />
              </div>
              <div>
                <b>Designed for Generations</b>
                <span>Ground-floor master suite + upstairs family retreat</span>
              </div>
            </div>
            <div className="pillar-item">
              <div className="pillar-icon">
                <ShieldCheck size={24} strokeWidth={1.75} />
              </div>
              <div>
                <b>Clear Commercial Zone Title</b>
                <span>Leading national &amp; private bank loans eligible</span>
              </div>
            </div>
          </div>
        </div>

        <motion.div
          className="family-frame"
          style={{ y: photoY }}
          onClick={() => onZoom('/assets/family-home.jpg', 'Home is where the heart is — YMS Residency')}
        >
          <img src="/assets/family-home.jpg" alt="Happy Indian family in their sunlit YMS Residency villa" />
          <div className="family-caption">
            <div>
              <span className="mono">LUXURY BLISSFUL LIFE</span>
              <b>Home is where the heart is.</b>
            </div>
            <motion.span
              className="canvas-badge-inline"
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            >
              <ZoomIn size={14} color="#8cff1a" />
              <span>Click to view</span>
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
