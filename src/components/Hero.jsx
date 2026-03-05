import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    setIsMobile(mobileQuery.matches);

    const handler = (e) => setIsMobile(e.matches);
    mobileQuery.addEventListener('change', handler);
    return () => mobileQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isMobile) {
      return;
    }

    const newParticles = Array.from({ length: 7 }, (_, i) => ({
      id: i,
      size: Math.random() * 8 + 5,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      duration: Math.random() * 60 + 40,
      delay: Math.random() * 15,
      opacityBase: Math.random() * 0.25 + 0.15,
      color: ['orange-400', 'amber-400', 'yellow-400', 'orange-500'][
        Math.floor(Math.random() * 4)
      ],
    }));
  }, [shouldReduceMotion, isMobile]);

  const nodes = [
    { id: 1, label: 'Sui', color: 'bg-blue-600' },
    { id: 2, label: 'Lightning', color: 'bg-yellow-500' },
    { id: 3, label: 'Phantom', color: 'bg-purple-600' },
    { id: 4, label: 'Wallet', color: 'bg-green-500' },
    { id: 5, label: 'Core', color: 'bg-orange-600' },
    { id: 6, label: 'nBTC', color: 'bg-indigo-600' },
    { id: 7, label: 'DeFi', color: 'bg-pink-600' },
    { id: 8, label: 'Partner', color: 'bg-teal-500' },
  ];

  // Smaller orbit + fewer nodes on mobile
  const visibleNodes = isMobile ? nodes.slice(0, 6) : nodes;
  const orbitRadius = isMobile ? 90 : 160;        // px
  const bowlSize = isMobile ? 'w-48 h-48' : 'w-72 h-72 md:w-80 md:h-80';

  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex flex-col items-center justify-center pt-16 pb-10 sm:pt-20 sm:pb-12 px-4 sm:px-6 md:px-8 lg:px-10 bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950 via-black to-black" />

      {!shouldReduceMotion && !isMobile && (
        <div className="absolute inset-0 pointer-events-none">
        </div>
      )}

      <motion.div
        className="relative z-20 text-center max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto w-full"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      >
        <h1 className="text-4xl xs:text-4.5xl sm:text-5xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight mb-5 sm:mb-6 md:mb-8 lg:mb-10 tracking-tight flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-3 px-2 sm:px-0">
          Earn Bitcoin Yield With a
          <span className="inline-block bg-orange-500 text-black font-bold px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full shadow-lg shadow-orange-600/40 text-xl sm:text-2xl md:text-3xl hover:scale-105 transition-transform duration-300">
            Single Click
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 md:mb-12 max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto px-4 sm:px-0">
          Secure way to put your Bitcoin to work — no complexity, no bridges.
        </p>

        <button className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-black font-bold text-base sm:text-lg md:text-xl px-8 sm:px-10 md:px-12 py-4 sm:py-5 rounded-full transition-all duration-300 shadow-xl shadow-orange-600/40 hover:shadow-orange-600/60 active:scale-95">
          Start Earning Now
        </button>
      </motion.div>

      <div className="relative z-10 mt-10 sm:mt-12 md:mt-10 lg:mt-8 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-xl xl:max-w-2xl aspect-square">
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{
            duration: isMobile ? 280 : 160,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {/* Bowl / pool */}
          <div
            className={`relative ${bowlSize} rounded-b-full bg-gradient-to-t from-orange-900/20 via-transparent to-transparent border border-orange-500/25 overflow-hidden backdrop-blur-[2px]`}
          >
            <motion.div
              className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 sm:space-y-3"
              animate={{ y: shouldReduceMotion ? 0 : [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-yellow-400 via-orange-400 to-yellow-500 rounded-full flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-bold text-black shadow-xl shadow-orange-600/50"
                  animate={shouldReduceMotion ? {} : { scale: [0.98, 1.03, 0.98] }}
                  transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ₿
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Orbiting nodes – responsive radius & size */}
          {visibleNodes.map((node, index) => {
            const angle = (index / visibleNodes.length) * 360;

            return (
              <motion.div
                key={node.id}
                className={`absolute w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full ${node.color} border border-orange-400/30 flex items-center justify-center shadow-md shadow-orange-500/20 backdrop-blur-sm`}
                style={{
                  transform: `rotate(${angle}deg) translateX(${orbitRadius}px) rotate(-${angle}deg)`,
                }}
                whileHover={{ scale: shouldReduceMotion ? 1 : 1.15 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <span className="text-[9px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-white">
                  {node.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

        {(!isMobile && !shouldReduceMotion) && (
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden md:block" viewBox="0 0 400 400">
            <g transform="translate(200,200)">
              {nodes.map((_, i) => {
                const angle = (i / nodes.length) * Math.PI * 2;
                const x = Math.cos(angle) * 130;
                const y = Math.sin(angle) * 130;
                return (
                  <line
                    key={i}
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    stroke="rgba(249, 115, 22, 0.16)"
                    strokeWidth="1"
                  />
                );
              })}
            </g>
          </svg>
        )}
      </div>
    </section>
  );
};

export default Hero;