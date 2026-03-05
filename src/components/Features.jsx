import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Lock, Cpu } from 'lucide-react';

const features = [
  {
    icon: <Lock className="w-12 h-12 sm:w-10 sm:h-10 text-orange-500" />,
    title: 'Non-Custodial',
    description:
      'Your Bitcoin stays under your full control. No third-party holds your funds.',
  },
  {
    icon: <Cpu className="w-12 h-12 sm:w-10 sm:h-10 text-orange-500" />,
    title: 'Sui Integration',
    description:
      'High-speed, low-cost transactions for maximum efficiency and scalability.',
  },
  {
    icon: <Zap className="w-12 h-12 sm:w-10 sm:h-10 text-orange-500" />,
    title: 'Native Lightning Integration',
    description:
      'Instant, cheap transfers — no more waiting for L1 Bitcoin confirmations.',
  },
  {
    icon: <Shield className="w-12 h-12 sm:w-10 sm:h-10 text-orange-500" />,
    title: 'Zero Trust Architecture',
    description:
      'Powered by advanced cryptography — eliminates bridge and custodian risks.',
  },
];

const Features = () => {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-28 bg-gradient-to-b from-black to-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14 sm:mb-16 md:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 md:mb-5">
            One-Click Bitcoin Yield
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-2xl md:max-w-3xl mx-auto px-2 sm:px-0">
            Deposit BTC and start earning instantly — secure, simple, and non-custodial.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 md:gap-8 lg:gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`
                group relative p-6 sm:p-7 md:p-8 
                bg-gray-900/50 border border-gray-800/70 rounded-2xl 
                backdrop-blur-sm 
                hover:border-orange-600/60 hover:bg-gray-900/70 
                transition-all duration-300 ease-out
                shadow-lg shadow-black/30 hover:shadow-orange-900/20
              `}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: index * 0.1 + 0.1 }}
            >
              <div className="mb-5 sm:mb-6 flex justify-center sm:justify-start">
                {feature.icon}
              </div>

              <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-center sm:text-left">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-base sm:text-[15.5px] leading-relaxed text-center sm:text-left">
                {feature.description}
              </p>

              {/* Optional subtle hover shine effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent pointer-events-none transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 sm:mt-14 md:mt-16 lg:mt-20">
          <button
            className={`
              inline-flex items-center justify-center
              bg-orange-600 hover:bg-orange-500 active:bg-orange-700
              text-black font-bold text-base sm:text-lg 
              px-8 sm:px-10 py-3.5 sm:py-4
              rounded-full
              transition-all duration-300 ease-out
              shadow-xl shadow-orange-600/30 hover:shadow-orange-500/50
              hover:scale-105 active:scale-100
              min-w-[220px] sm:min-w-[260px]
            `}
          >
            Explore Yield Opportunities
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;