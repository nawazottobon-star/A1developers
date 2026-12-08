import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, MapPin, Navigation, ZoomIn } from 'lucide-react';
import { ARCHIVE_IMAGES, CONTACT, LANDMARKS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const step = now => {
      const k = Math.min(1, (now - start) / 1300);
      const eased = 1 - Math.pow(1 - k, 3);
      setVal(Math.round(to * eased));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <b ref={ref}>
      {val.toLocaleString()}
      {val >= to ? suffix : ''}
    </b>
  );
}

export default function LocationAndGallery({ onBookVisit, onZoom }) {
  return (
    <>
      <section className="sec" id="location">
        <div className="container">
          <div className="stats-band">
            <div className="stat-tile highlight">
              <Counter to={9} />
              <span>Exclusive Villa Plots</span>
            </div>
            <div className="stat-tile">
              <Counter to={256} suffix=".5" />
              <span>Sq.Yd Largest Plot</span>
            </div>
            <div className="stat-tile">
              <Counter to={30} suffix="′" />
              <span>Wide Roads on 3 Sides</span>
            </div>
            <div className="stat-tile">
              <Counter to={3000} />
              <span>SFT Largest Built-Up</span>
            </div>
          </div>

          <div className="loc-grid">
            <div>
              <SectionKicker num="06" label="Location & Connectivity" />
              <h2 className="display" style={{ fontSize: 'clamp(2.3rem, 4.2vw, 4rem)', marginTop: '12px' }}>
                In the heart of <span className="marker-mango">Anantapur.</span>
              </h2>
              <p style={{ marginTop: '12px', color: '#52525b', maxWidth: '46ch' }}>
                Positioned along the SK University – Kadiri – Chennai Highway corridor, with swift access to
                universities, hospitals, civic offices, and HYD–Bangalore NH44.
              </p>

              <div className="landmark-list">
                {LANDMARKS.map(lm => (
                  <div className="landmark-item" key={lm.name}>
                    <MapPin size={16} style={{ marginTop: '2px', flex: 'none' }} />
                    <div>
                      <b>{lm.name}</b>
                      <span>{lm.zone}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="plate-card"
              style={{ cursor: 'zoom-in' }}
              onClick={() => onZoom('/assets/location-map-4k.jpg', 'YMS Residency — Anantapur Connectivity Map')}
            >
              <div className="plate-head">
                <div>
                  <h3>Connectivity Map</h3>
                  <span className="mono" style={{ fontSize: '0.72rem', color: '#52525b' }}>
                    SK University · NH44 · R.T.O. Road
                  </span>
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <ZoomIn size={15} /> Click to view
                </span>
              </div>
              <img
                src="/assets/location-map-4k.jpg"
                alt="YMS Residency Anantapur Connectivity Map"
                style={{ borderRadius: '12px', border: '1px solid rgba(11,11,13,0.1)' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="gallery" style={{ paddingBottom: '56px' }}>
        <div className="container" style={{ marginBottom: '26px' }}>
          <SectionKicker num="07" label="Residence Gallery" />
          <h2 className="display" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.8rem)', marginTop: '12px' }}>
            Every angle of your <span className="marker-cotton">future home.</span>
          </h2>
        </div>

        <div className="marquee-wrap">
          <div className="marquee-track">
            {ARCHIVE_IMAGES.concat(ARCHIVE_IMAGES).map((item, idx) => (
              <div
                className="mq-card"
                key={`${item.title}-${idx}`}
                onClick={() => onZoom(item.src, item.title)}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="mq-card-foot">
                  <b>{item.title}</b>
                  <span>{item.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ borderBottom: 'none', paddingTop: '24px' }}>
        <div className="container">
          <motion.div
            className="visit-banner"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <SectionKicker label="Private Site Walkthrough" />
              <h2 className="display" style={{ fontSize: 'clamp(2.4rem, 4.4vw, 4.2rem)', marginTop: '12px' }}>
                Come see where your family will live.
              </h2>
              <p style={{ marginTop: '14px', maxWidth: '46ch', fontWeight: 500 }}>
                <strong>{CONTACT.company}</strong>
                <br />
                {CONTACT.address}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                <button className="btn-primary" type="button" onClick={() => onBookVisit()}>
                  <span>Book a Private Site Visit</span>
                  <ArrowUpRight size={16} />
                </button>
                <a
                  className="btn-cotton"
                  style={{ background: '#ffffff' }}
                  href="https://maps.google.com/?q=RTO+Office+Road+Anantapur"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Navigation size={15} />
                  <span>Open Office Directions</span>
                </a>
              </div>
            </div>

            <div
              className="visit-thumb"
              onClick={() => onZoom('/assets/west-villa-4k.jpg', 'YMS Residency — West-Facing Villa')}
            >
              <img src="/assets/west-villa-4k.jpg" alt="YMS Residency West-Facing Villa" />
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="site-foot">
        <div className="foot-inner">
          <span>© {CONTACT.company} · {CONTACT.project}, Anantapur. Villas, plots and farmlands available.</span>
          <span>GST, registration, electrical meter, loan charges and applicable government taxes are borne by the customer. Renders are indicative.</span>
        </div>
      </footer>
    </>
  );
}
