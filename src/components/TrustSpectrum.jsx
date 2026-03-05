import React from 'react';

const TrustSpectrum = () => {
  const stages = [
    { label: 'Custodian', color: 'bg-orange-950/70', textColor: 'text-orange-300' },
    { label: 'Semi custodian', color: 'bg-orange-900/60', textColor: 'text-orange-300' },
    { label: 'Collusive', color: 'bg-orange-800/50', textColor: 'text-orange-200' },
    { label: 'Non-collusive optimistic', color: 'bg-orange-700/45', textColor: 'text-orange-100' },
    { label: 'Non-collusive centralized', color: 'bg-orange-600/40', textColor: 'text-white' },
    { label: 'Non-collusive decentralized', color: 'bg-amber-600/35', textColor: 'text-white' },
    { label: 'Trustless', color: 'bg-amber-500/30', textColor: 'text-amber-100' },
  ];

  const solutions = [
    { name: 'wBTC\ncbBTC', pos: 8, align: 'left' },
    { name: 'tBTC\nArch\nNetwork', pos: 22, align: 'left' },
    { name: 'NEAR BTC\nICP BTC', pos: 38, align: 'center' },
    { name: 'BitVM2', pos: 55, align: 'center' },
    { name: 'Starknet ZK', pos: 72, align: 'right' },
    { name: 'Native nBTC', pos: 88, align: 'right' },
    { name: 'Native UTXO BTC', pos: 100, align: 'right' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 
                    bg-linear-to-b from-slate-950 to-slate-900 
                    rounded-xl border border-slate-700/50 shadow-2xl">

      {/* Title */}
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center text-orange-400 mb-8 md:mb-12 tracking-tight">
        Trust Spectrum of BTC Interoperability
      </h2>

      {/* Main bar container */}
      <div className="relative h-28 sm:h-32 md:h-36 mb-12 md:mb-16">

        {/* Gradient bar background */}
        <div className="absolute inset-x-0 h-3 sm:h-4 rounded-full bg-linear-to-r from-orange-950 via-orange-800 to-amber-600 opacity-80 top-1/2 -translate-y-1/2" />

        {/* Thin glow line */}
        <div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-amber-400/60 to-transparent top-1/2" />

        {/* Stage markers + labels */}
        <div className="absolute inset-x-0 top-0 flex justify-between px-1 sm:px-2 md:px-4 lg:px-6 text-[10px] sm:text-xs md:text-sm font-medium">
          {stages.map((stage, i) => (
            <div
              key={stage.label}
              className="flex flex-col items-center flex-1"
            >
              <div className={`w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 rounded-full ${stage.color} border border-orange-400/40 mt-1 md:mt-2`} />
              <div className={`mt-1.5 md:mt-2 text-center leading-tight ${stage.textColor} whitespace-pre-line`}>
                {stage.label}
              </div>
            </div>
          ))}
        </div>

        {/* Arrow at the end */}
        <div className="absolute -right-1 sm:-right-2 top-1/2 -translate-y-1/2 text-amber-300 text-xl sm:text-2xl md:text-3xl font-black pointer-events-none">
          →
        </div>
      </div>

      {/* Solutions labels */}
      <div className="relative h-20 sm:h-24 md:h-28 lg:h-32 mb-6 md:mb-10">
        {solutions.map((item) => (
          <div
            key={item.name}
            className="absolute top-0 text-xs sm:text-sm md:text-base font-semibold text-slate-200 whitespace-pre-line leading-tight drop-shadow-md"
            style={{
              left: `${item.pos}%`,
              transform: `translateX(-50%)`,
              textAlign: item.align,
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="text-center text-slate-400 text-xs sm:text-sm md:text-base italic px-2">
        <span className="font-medium text-amber-300">Trust Minimized</span>
        <span className="mx-2 sm:mx-3">•••</span>
        <span className="text-orange-300/80">← more trust required</span>
        <span className="mx-1 sm:mx-2">•</span>
        <span className="text-amber-400">less trust required →</span>
      </div>

    </div>
  );
};

export default TrustSpectrum;