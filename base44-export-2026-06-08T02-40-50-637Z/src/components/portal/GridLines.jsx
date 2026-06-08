import { motion } from 'framer-motion';

export default function GridLines() {
  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 1 }}>
      {/* Vertical center line */}
      <motion.div
        className="absolute top-0 bottom-0 left-1/2 -translate-x-[0.5px] w-[1px]"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(223,255,0,0.06) 30%, rgba(223,255,0,0.06) 70%, transparent)' }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
      />
      {/* Horizontal center line */}
      <motion.div
        className="absolute left-0 right-0 top-1/2 -translate-y-[0.5px] h-[1px]"
        style={{ background: 'linear-gradient(to right, transparent, rgba(223,255,0,0.06) 30%, rgba(223,255,0,0.06) 70%, transparent)' }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
      />
    </div>
  );
}