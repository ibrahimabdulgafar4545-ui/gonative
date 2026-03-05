import React from 'react';

const EcosystemPartners = () => {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 
                    bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 
                    rounded-xl sm:rounded-2xl border border-slate-800/40 shadow-2xl">

      <div className="relative mb-10 md:mb-14">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-amber-400/20 to-yellow-400/10 blur-xl opacity-60 md:opacity-70" />
        <h2 className="relative text-center text-3xl sm:text-4xl md:text-5xl font-extrabold 
                       bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400 
                       bg-clip-text text-transparent tracking-tight">
          Ecosystem & Partners
        </h2>
        <div className="w-32 sm:w-40 h-0.5 bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-400 
                        mx-auto mt-3 sm:mt-4 rounded-full" />
      </div>

      {/* Partners grid - responsive columns */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 
                      gap-x-5 sm:gap-x-6 md:gap-x-8 gap-y-5 sm:gap-y-6 text-center 
                      text-slate-200 text-sm sm:text-base md:text-lg font-medium">

        <div>Sui 💧</div>
        <div>Ika 🦑</div>
        <div>SuiHub</div>
        <div>COSMOS ⚛️</div>
        <div>Agoric □</div>
        <div>Full Sail</div>
        <div>patara ○</div>
        <div>noodles</div>
        <div>brinc</div>
        <div>Merlin Chain ✨</div>
        <div>Momentum</div>

        <div>Merlin Chain ✨</div>
        <div>magma</div>
        <div>Turbos</div>
        <div>BIMA</div>
        <div>FlowX.finance</div>
        <div>COVAULT</div>
        <div>kai finance</div>
        <div>talentum</div>
        <div>EHKD</div>
        <div>Union</div>

        <div>TOKEO</div>
        <div>AZTEQ METAVERSE</div>
        <div>Nativerse</div>
        <div>nemo</div>
        <div>asdis</div>
        <div>swyke</div>
        <div>m+re</div>
        <div>SYMBIOTIC</div>
        <div>AXELAR</div>
        <div>Secret</div>

        <div>Secret</div>
        <div>AEON</div>
        <div>avail</div>
        <div>C|E</div>
        <div>BQ Labs</div>
        <div>VOLO</div>
        <div>Bolt</div>
        <div>Rooch</div>
        <div>GHPF</div>
        <div>Cheddar</div>
      </div>

      <div className="mt-12 md:mt-16 opacity-70 text-center text-slate-500 text-xs sm:text-sm">
        Partners building the future of native BTC interoperability
      </div>

    </div>
  );
};

export default EcosystemPartners;