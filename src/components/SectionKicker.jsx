import { motion } from 'framer-motion';

export default function SectionKicker({ num, label, light = false }) {
  return (
    <motion.div
      className={`kicker ${light ? 'kicker-light' : ''}`}
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {num && <span className="kicker-num">{num}</span>}
      <motion.span
        className="kicker-rule"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
      />
      <span className="kicker-text">{label}</span>
    </motion.div>
  );
}
