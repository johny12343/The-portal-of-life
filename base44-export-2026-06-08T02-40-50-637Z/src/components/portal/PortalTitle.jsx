import { motion } from 'framer-motion';

export default function PortalTitle() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none" style={{ zIndex: 2 }}>
      <motion.h1
        className="font-display font-800 tracking-[0.15em] uppercase leading-none select-none"
        style={{
          fontSize: 'clamp(3rem, 9vw, 10rem)',
          color: 'rgba(244, 244, 249, 0.03)',
          textShadow: '0 0 80px rgba(223,255,0,0.04)',
        }}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
      >
        PORTAL
      </motion.h1>
    </div>
  );
}