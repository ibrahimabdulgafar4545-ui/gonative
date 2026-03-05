import React from 'react';

const Roadmap = () => {
  const milestones = [
    {
      title: "Native Alpha",
      date: "April '25",
      dotColor: "bg-orange-500",
      items: [
        "nBTC smart contracts & UI for minting",
        "Bitcoin proving + verification system on Sui",
        "Select DeFi partner integrations for Alpha",
        "Proving Bitcoin testnet & mainnet on Sui",
        "Community activation & Marketing for nBTC",
        "Community activation and Marketing"
      ]
    },
    {
      title: "Native Beta",
      date: "Summer 2025",
      dotColor: "bg-amber-500",
      items: [
        "IKA testnet integration",
        "Enable withdrawals",
        "Bridge transactions",
        "Co-marketing with partners",
        "Testnet Campaign & User activities",
        "BTCF Beelevers NFT Launch"
      ]
    },
    {
      title: "Native Mainnet",
      date: "End of Q3 2025",
      dotColor: "bg-yellow-500",
      items: [
        "Bitcoin Yield Hub for minting",
        "More DeFi & Social Apps integrations",
        "Liquidity mining",
        "Co-marketing & PR"
      ]
    },
    {
      title: "Expansion & TGE",
      date: "Q4 2025 – Q1 2026",
      dotColor: "bg-amber-400",
      items: [
        "Bitcoin \"Single-click\" integration",
        "TGE",
        "Governance module",
        "BTC Orchestration",
        "IBC Integration",
        "Doge & Litecoin integration",
        "PR & Marketing campaigns"
      ]
    }
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 
                    bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 
                    rounded-2xl border border-slate-800/50 shadow-2xl">

      <div className="text-center mb-12 md:mb-16">
        <div className="inline-block px-5 py-1.5 md:px-6 md:py-2 rounded-full 
                       bg-slate-800/60 border border-slate-700 mb-4 md:mb-6">
          <span className="text-slate-300 font-medium tracking-wide text-sm md:text-base">
            Our Roadmap
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-orange-400 tracking-tight">
          The <span className="text-amber-300">Road</span> Ahead
        </h2>
      </div>

      {/* Timeline */}
      <div className="relative">

        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-0.5 
                        bg-gradient-to-b from-orange-600/30 via-amber-500/30 to-yellow-500/20 
                        rounded-full hidden md:block pointer-events-none" />

        <div className="space-y-10 sm:space-y-14 md:space-y-0 md:hidden">
          {milestones.map((milestone) => (
            <div
              key={milestone.title}
              className="relative bg-slate-800/40 backdrop-blur-sm 
                         border border-slate-700/60 rounded-xl p-5 sm:p-6 shadow-lg
                         transition-all hover:border-orange-700/30"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
                <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${milestone.dotColor} 
                                ring-4 ring-slate-900/70 flex-shrink-0`} />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-orange-300">
                    {milestone.title}
                  </h3>
                  <p className="text-slate-400 text-sm sm:text-base mt-0.5">
                    {milestone.date}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5 sm:space-y-3 text-slate-300 text-sm sm:text-base pl-8 sm:pl-10">
                {milestone.items.map((item, i) => (
                  <li 
                    key={i} 
                    className="relative pl-6 before:absolute before:-left-1 before:top-[0.55rem] 
                               before:w-2 before:h-2 before:bg-orange-500/60 before:rounded-full"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hidden md:block relative">
          {milestones.map((milestone, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={milestone.title}
                className={`relative flex items-start mb-20 lg:mb-28 last:mb-0 
                           ${isEven ? 'justify-start' : 'justify-end'}`}
              >
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 z-10">
                  <div className={`w-5 h-5 lg:w-6 lg:h-6 rounded-full ${milestone.dotColor} 
                                  ring-8 ring-slate-950 border-2 border-slate-700 shadow-xl`} />
                </div>

                <div
                  className={`w-full md:w-5/12 lg:w-5/12 xl:w-4/12 2xl:w-[38%]
                             bg-slate-800/45 backdrop-blur-md border border-slate-700/60 
                             rounded-xl p-6 lg:p-7 xl:p-8 shadow-xl 
                             transition-all duration-300 hover:shadow-2xl hover:border-orange-700/40
                             ${isEven ? 'mr-auto text-left' : 'ml-auto text-left'}`}
                >
                  <h3 className="text-xl lg:text-2xl font-bold text-orange-300 mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-slate-400 font-medium mb-5 lg:mb-6">
                    {milestone.date}
                  </p>

                  <ul className="space-y-3 lg:space-y-3.5 text-slate-200 text-[15px] lg:text-base">
                    {milestone.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400/70 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-16 md:mt-20 text-center">
        <p className="text-slate-400 italic text-base md:text-lg">
          Ecosystem & Partners
        </p>
        <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-500 
                        mx-auto mt-3 rounded-full" />
      </div>
    </div>
  );
};

export default Roadmap;