import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setPct(prev => {
        const next = Math.min(100, prev + Math.ceil(Math.random() * 16 + 6));
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setVisible(false);
            onDone?.();
          }, 260);
        }
        return next;
      });
    }, 55);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="preloader-inner">
            <motion.div
              className="preloader-logo-card"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            >
              <img src="/assets/yms-logo.png" alt="YMS Residency Logo" />
            </motion.div>

            <motion.h1
              className="preloader-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              A1 INFRA DEVELOPERS
            </motion.h1>

            <motion.div
              className="preloader-sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              YMS Residency · Anantapur
            </motion.div>

            <div className="preloader-track">
              <div className="preloader-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="preloader-pct">{pct}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
