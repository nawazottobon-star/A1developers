import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { CONTACT, PLOTS } from '../data/ymsData';
import SectionKicker from './SectionKicker';

export function VisitModal({ open, initialPlot, onClose }) {
  const [plot, setPlot] = useState('Any available plot');
  const [facing, setFacing] = useState('East-Facing');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPlot) {
      const match = PLOTS.find(p => p.id === Number(initialPlot));
      if (match) setPlot(`Plot ${match.id} (${match.area} Sq.Yd · ${match.built} SFT)`);
    }
    setSubmitted(false);
  }, [initialPlot, open]);

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = e => {
    e.preventDefault();
    const summary = `YMS Residency Visit Request — Name: ${name}, Phone: ${phone}, Plot: ${plot}, Facing: ${facing}${date ? `, Date: ${date}` : ''}.`;
    if (CONTACT.whatsappDigits) {
      window.open(`https://wa.me/${CONTACT.whatsappDigits}?text=${encodeURIComponent(summary)}`, '_blank', 'noopener');
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={e => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label="Schedule a Private Site Visit"
        >
          <motion.div
            className="modal-box"
            initial={{ scale: 0.94, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <button className="modal-x" type="button" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>

            <SectionKicker label={CONTACT.company} />
            <h3 className="display" style={{ fontSize: '2.4rem', marginTop: '10px' }}>
              Schedule a <span className="marker-cotton">Private Visit</span>
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#52525b', marginTop: '6px' }}>{CONTACT.address}</p>

            <form className="form-stack" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="v-name">Full Name</label>
                <input id="v-name" type="text" required placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
              </div>

              <div className="form-2col">
                <div className="field">
                  <label htmlFor="v-phone">Mobile Number</label>
                  <input id="v-phone" type="tel" required placeholder="+91 9XXXX XXXXX" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="field">
                  <label htmlFor="v-plot">Preferred Plot</label>
                  <select id="v-plot" value={plot} onChange={e => setPlot(e.target.value)}>
                    <option value="Any available plot">Any available plot</option>
                    {PLOTS.map(p => (
                      <option key={p.id} value={`Plot ${p.id} (${p.area} Sq.Yd · ${p.built} SFT)`}>
                        Plot {p.id} · {p.area} Sq.Yd
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-2col">
                <div className="field">
                  <label htmlFor="v-face">Villa Facing</label>
                  <select id="v-face" value={facing} onChange={e => setFacing(e.target.value)}>
                    <option value="East-Facing">East-Facing (Home Theater)</option>
                    <option value="West-Facing">West-Facing (Dual Balcony)</option>
                    <option value="Open to both">Open to both</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="v-date">Preferred Date</label>
                  <input id="v-date" type="date" value={date} onChange={e => setDate(e.target.value)} />
                </div>
              </div>

              <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', marginTop: '6px' }}>
                Request Site Visit &amp; Brochure
              </button>
            </form>

            {submitted && (
              <div
                style={{
                  marginTop: '14px',
                  padding: '14px 16px',
                  borderRadius: '12px',
                  background: '#fdebf3',
                  border: '1px solid #0b0b0d',
                  fontSize: '0.86rem',
                  display: 'flex',
                  gap: '10px',
                  alignItems: 'flex-start'
                }}
              >
                <CheckCircle2 size={18} style={{ flex: 'none', marginTop: '2px' }} />
                <div>
                  <strong>Request prepared for {name}</strong> — {plot} ({facing}). Office: {CONTACT.address}.
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    if (item) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={e => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label="4K Image Preview"
        >
          <motion.div
            className="lb-wrap"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
          >
            <button
              className="modal-x"
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              style={{ position: 'fixed', top: '20px', right: '20px' }}
            >
              <X size={18} />
            </button>
            <img src={item.src} alt={item.caption} />
            <div className="mono" style={{ color: '#f6c2d9', fontSize: '0.8rem' }}>
              {item.caption}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
