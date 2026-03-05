import React from 'react';
import { motion } from 'framer-motion';
import { Wallet, Vault, Zap } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Connect to your Wallet',
    description: 'Securely link your wallet in seconds.',
    icon: <Wallet className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 text-orange-500" />,
    visual: 'bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-5 sm:p-6 flex items-center justify-center border border-orange-500/20',
  },
  {
    number: 2,
    title: 'Choose your preferred vault',
    description: 'Select the yield strategy that fits you.',
    icon: <Vault className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 text-orange-500" />,
    visual: 'bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-5 sm:p-6 flex items-center justify-center border border-orange-500/20',
  },
  {
    number: 3,
    title: 'Earn yield on your Bitcoin',
    description: 'Start earning — automatically.',
    icon: <Zap className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 text-orange-500" />,
    visual: 'bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-5 sm:p-6 flex items-center justify-center border border-orange-500/20',
  },
];

const HowItWorks = () => {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-gray-950 to-black">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">

        <div className="text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 tracking-tight">
            How <span className="text-orange-500">Bitcoin Yield Hub</span> works
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl lg:max-w-4xl mx-auto leading-relaxed px-2 sm:px-0">
            Native is a next-generation interoperability solution designed to overcome Bitcoin’s limitations
            and establish Bitcoin as a core asset in DeFi.
          </p>
        </div>

        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-900 border border-orange-500/30 rounded-full text-orange-400 font-semibold text-base sm:text-lg md:text-xl">
            3 step process
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="group relative bg-gray-900/60 border border-gray-800 rounded-2xl overflow-hidden backdrop-blur-sm hover:border-orange-500/60 transition-all duration-300 shadow-xl shadow-black/40 flex flex-col"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
            >
              <div className={step.visual}>
                {step.icon}
              </div>

              <div className="absolute top-4 left-4 sm:top-5 sm:left-5 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-orange-500 rounded-full flex items-center justify-center text-black font-bold text-lg sm:text-xl md:text-2xl shadow-lg ring-1 ring-orange-400/30">
                {step.number}
              </div>

              <div className="p-6 sm:p-7 md:p-8 lg:p-10 flex flex-col flex-grow">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 text-white group-hover:text-orange-100 transition-colors">
                  {step.title}
                </h3>
                <p className="text-base sm:text-lg text-gray-300 mt-auto">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-12 md:mt-14 lg:mt-16">
          <p className="text-base sm:text-lg md:text-xl text-gray-400 font-medium">
            Simple. Secure. Start earning Bitcoin yield in minutes.
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;