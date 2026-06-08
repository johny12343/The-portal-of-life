const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import AnimatedBackground from '../components/portal/AnimatedBackground';
import LoadingSequence from '../components/portal/LoadingSequence';
import GridLines from '../components/portal/GridLines';
import PortalTitle from '../components/portal/PortalTitle';
import DestinationCard from '../components/portal/DestinationCard';

const DESTINATIONS = [
  {
    title: 'Pureform',
    description: 'Enter Pureform',
    link: 'https://website1.com',
    image: 'https://media.db.com/images/public/6a26243e412848c29ea94b52/e41d73250_generated_d8994400.png',
  },
  {
    title: 'Financelife',
    description: 'Enter Financelife',
    link: 'https://website2.com',
    image: 'https://media.db.com/images/public/6a26243e412848c29ea94b52/3e04af38e_generated_150067aa.png',
  },
  {
    title: 'Watershed',
    description: 'Enter Watershed',
    link: 'https://website3.com',
    image: 'https://media.db.com/images/public/6a26243e412848c29ea94b52/8ba356c79_generated_708480c3.png',
  },
];

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ backgroundColor: '#05070A' }}>
      {/* Loading */}
      <LoadingSequence onComplete={handleLoadComplete} />

      {/* Background layers */}
      <AnimatedBackground />
      <GridLines />

      {/* Ghost title behind cards */}
      <PortalTitle />

      {/* Main content */}
      {isLoaded && (
        <div className="relative flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 py-8" style={{ zIndex: 10 }}>
          {/* Header */}
          <motion.div
            className="text-center mb-8 sm:mb-12 md:mb-16"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          >
            <h1
              className="font-display font-800 tracking-[0.15em] uppercase leading-none mb-3 sm:mb-4"
              style={{
                fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                color: '#F4F4F9',
              }}
            >
              PORTAL
            </h1>
            <motion.p
              className="font-mono text-sm sm:text-base tracking-[0.25em] uppercase"
              style={{ color: '#8A8F98' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Choose a destination
            </motion.p>

            {/* Decorative line */}
            <motion.div
              className="mx-auto mt-4 sm:mt-6 h-[1px]"
              style={{ background: 'linear-gradient(to right, transparent, rgba(223,255,0,0.3), transparent)' }}
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            />
          </motion.div>

          {/* 2x2 Grid */}
          <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 md:gap-6">
            {DESTINATIONS.map((dest, i) => (
              <DestinationCard
                key={dest.title}
                title={dest.title}
                description={dest.description}
                link={dest.link}
                image={dest.image}
                index={i}
              />
            ))}
          </div>

          {/* Footer */}
          <motion.div
            className="mt-10 sm:mt-14 md:mt-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <p
              className="font-mono text-xs tracking-[0.3em] uppercase"
              style={{ color: 'rgba(138, 143, 152, 0.5)' }}
            >
              Nexus v1.0 — All systems operational
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}