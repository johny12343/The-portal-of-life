import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function DestinationCard({ title, description, link, image, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isTransiting, setIsTransiting] = useState(false);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = ((e.clientY - centerY) / rect.height) * -8;
    const y = ((e.clientX - centerX) / rect.width) * 8;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const handleClick = () => {
    setIsTransiting(true);
    setTimeout(() => {
      window.open(link, '_blank', 'noopener,noreferrer');
      setTimeout(() => setIsTransiting(false), 300);
    }, 350);
  };

  const sectorLabel = `0${index + 1}`;

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      style={{ perspective: '1000px' }}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 + index * 0.15, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
      tabIndex={0}
      role="link"
      aria-label={`Open ${title}`}
    >
      {/* Transit flash overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl z-20 pointer-events-none"
        style={{ backgroundColor: '#DFFF00' }}
        initial={{ opacity: 0 }}
        animate={isTransiting ? { opacity: [0, 0.8, 0] } : { opacity: 0 }}
        transition={{ duration: 0.35 }}
      />

      <motion.div
        className="relative overflow-hidden rounded-2xl h-full min-h-[220px] sm:min-h-[280px] md:min-h-[320px]"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.15s ease-out',
          background: 'rgba(20, 24, 33, 0.65)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: `1px solid ${isHovered ? 'rgba(223,255,0,0.35)' : 'rgba(255,255,255,0.08)'}`,
          boxShadow: isHovered
            ? '0 0 40px rgba(223,255,0,0.08), inset 0 0 30px rgba(223,255,0,0.03)'
            : 'none',
        }}
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover transition-all duration-700"
            style={{
              opacity: isHovered ? 0.3 : 0.15,
              filter: 'saturate(0.3)',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(5,7,10,0.9) 0%, rgba(5,7,10,0.5) 100%)',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between h-full p-5 sm:p-7 md:p-8">
          {/* Top row */}
          <div className="flex items-start justify-between">
            <span
              className="font-mono text-xs tracking-[0.25em] uppercase"
              style={{ color: isHovered ? '#DFFF00' : '#8A8F98' }}
            >
              {sectorLabel}
            </span>
            <motion.div
              animate={{ rotate: isHovered ? 0 : -45, opacity: isHovered ? 1 : 0.4 }}
              transition={{ duration: 0.3 }}
            >
              <ArrowUpRight
                className="w-5 h-5"
                style={{ color: isHovered ? '#DFFF00' : '#8A8F98' }}
              />
            </motion.div>
          </div>

          {/* Bottom row */}
          <div>
            <h3
              className="font-display font-700 text-xl sm:text-2xl md:text-3xl tracking-wide uppercase mb-2"
              style={{ color: '#F4F4F9' }}
            >
              {title}
            </h3>
            <p
              className="font-mono text-sm tracking-wide transition-opacity duration-500"
              style={{
                color: '#8A8F98',
                opacity: isHovered ? 1 : 0.5,
              }}
            >
              {description}
            </p>

            {/* Accent line */}
            <motion.div
              className="mt-4 h-[1px] rounded-full"
              style={{ backgroundColor: '#DFFF00' }}
              initial={{ width: '0%' }}
              animate={{ width: isHovered ? '100%' : '0%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Focus ring for keyboard navigation */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none ring-0 group-focus-visible:ring-[3px] group-focus-visible:ring-offset-2"
          style={{
            '--tw-ring-color': '#DFFF00',
            '--tw-ring-offset-color': '#05070A',
          }}
        />
      </motion.div>
    </motion.div>
  );
}