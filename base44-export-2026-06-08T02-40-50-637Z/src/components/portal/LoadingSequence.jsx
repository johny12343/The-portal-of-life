import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingSequence({ onComplete }) {
  const [counter, setCounter] = useState(0);
  const [phase, setPhase] = useState('counting'); // counting -> reveal -> done

  useEffect(() => {
    const duration = 2000;
    const interval = 16;
    const steps = duration / interval;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min((step / steps), 1);
      // Ease-in-out curve
      const eased = progress < 0.5
        ? 2 * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;
      setCounter(eased * 100);

      if (step >= steps) {
        clearInterval(timer);
        setPhase('reveal');
        setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 600);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 flex flex-col items-center justify-center"
          style={{ backgroundColor: '#05070A', zIndex: 50 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Top progress bar */}
          <div className="fixed top-0 left-0 right-0 h-[1px]">
            <motion.div
              className="h-full"
              style={{ backgroundColor: '#DFFF00' }}
              initial={{ width: '0%' }}
              animate={{ width: `${counter}%` }}
              transition={{ duration: 0.05 }}
            />
          </div>

          {/* Counter */}
          <motion.div
            className="font-mono text-sm tracking-[0.3em] uppercase"
            style={{ color: '#8A8F98' }}
            animate={phase === 'reveal' ? { opacity: 0, y: -20 } : {}}
            transition={{ duration: 0.3 }}
          >
            <span style={{ color: '#DFFF00' }}>
              {counter.toFixed(2)}
            </span>
            <span className="ml-2">%</span>
          </motion.div>

          {/* System text */}
          <motion.p
            className="font-mono text-xs mt-4 tracking-[0.2em] uppercase"
            style={{ color: '#8A8F98' }}
            initial={{ opacity: 0 }}
            animate={phase === 'reveal'
              ? { opacity: 0, y: -10 }
              : { opacity: counter > 10 ? 0.6 : 0 }
            }
            transition={{ duration: 0.3 }}
          >
            initializing nexus
          </motion.p>

          {/* Portal flash on reveal */}
          {phase === 'reveal' && (
            <motion.h1
              className="absolute font-display font-800 tracking-[0.15em] uppercase"
              style={{
                fontSize: 'clamp(3rem, 9vw, 10rem)',
                color: '#DFFF00',
              }}
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            >
              PORTAL
            </motion.h1>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}