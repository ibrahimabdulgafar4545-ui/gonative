import React from 'react';

const WhyNBTC = () => {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-b from-gray-950 via-indigo-950/20 to-black text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main rounded container */}
        <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800/70 rounded-2xl sm:rounded-3xl shadow-2xl shadow-black/50 overflow-hidden">
          <div className="p-6 sm:p-8 md:p-10 lg:p-12 xl:p-16">
            {/* Main heading */}
            <div className="text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight tracking-tight">
                Why <span className="text-orange-500">nBTC</span>?
              </h2>
            </div>

            {/* Main explanation paragraph */}
            <div className="text-center mb-10 sm:mb-12 md:mb-16 lg:mb-20 max-w-3xl lg:max-w-4xl mx-auto">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 leading-relaxed px-2 sm:px-0">
                nBTC is a non-custodial, trust-minimized representation of Bitcoin, maintaining a 1:1 backing with real BTC. 
                It brings Bitcoin’s liquidity into DeFi while preserving user control and aligning with Bitcoin’s core principles. 
                Designed with security, decentralization, and permissionless verification at its core, nBTC enables users to 
                transact, stake, and engage in DeFi with Bitcoin, all without compromising sovereignty.
              </p>
            </div>

            {/* Subsection heading */}
            <div className="text-center mb-6 sm:mb-8 md:mb-10 lg:mb-12">
              <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-orange-400">
                Why Protocols Choose nBTC
              </h3>
            </div>

            {/* First paragraph */}
            <div className="text-center mb-6 sm:mb-8 max-w-3xl lg:max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed px-3 sm:px-0">
                nBTC brings the deepest asset in crypto — Bitcoin — into DeFi with security developers can trust.
              </p>
            </div>

            {/* Architecture explanation */}
            <div className="text-center mb-8 sm:mb-10 max-w-3xl lg:max-w-4xl mx-auto">
              <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed px-3 sm:px-0">
                Built on IKA's zero-trust MPC architecture, nBTC delivers Bitcoin to any Sui app without custodians, 
                bridges, or attack-surface bloat.
              </p>
            </div>

            {/* For builders intro */}
            <div className="text-center mb-8 sm:mb-10">
              <p className="text-lg sm:text-xl md:text-2xl font-semibold text-white">
                For builders, that means:
              </p>
            </div>

            {/* Benefits */}
            <div className="max-w-3xl lg:max-w-4xl mx-auto space-y-10 sm:space-y-12 md:space-y-14 lg:space-y-16 text-center">
              <div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-400 mb-3 sm:mb-4">
                  Instant access to Bitcoin’s $2T+ liquidity
                </h4>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2 sm:px-0">
                  Plug nBTC into lending, LP, perps, options, stablecoins — your TVL and volumes scale instantly.
                </p>
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-400 mb-3 sm:mb-4">
                  Production-grade security
                </h4>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2 sm:px-0">
                  Backed by battle-tested 2PC-MPC, nBTC removes the bridge-risk and multisig nightmares that killed BTC bridges in the past.
                </p>
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-400 mb-3 sm:mb-4">
                  Composable by design
                </h4>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2 sm:px-0">
                  nBTC is native to Sui: move, borrow, LP, mint, stake, leverage — everything works out-of-the-box, no wrapping games.
                </p>
              </div>

              <div>
                <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-orange-400 mb-3 sm:mb-4">
                  Higher yield for your users
                </h4>
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed px-2 sm:px-0">
                  Bitcoin holders finally get real DeFi yield, and your protocol becomes the gateway for it.
                </p>
              </div>
            </div>

            {/* Final CTA */}
            <div className="text-center mt-12 sm:mt-16 md:mt-20 lg:mt-24">
              <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-4 sm:mb-6 leading-relaxed px-4 sm:px-0">
                Bring Bitcoin into your protocol. Attract more users. Unlock deeper liquidity.
              </p>

              <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-500 mb-8 sm:mb-10">
                Build with nBTC.
              </p>

              {/* Large orange BTC icon with wings */}
              <div className="flex justify-center">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl shadow-orange-600/50 text-white text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold">
                  ₿
                  {/* Wings placeholder – consider replacing with SVG */}
                  <span className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl rotate-12">🪽</span>
                  <span className="absolute -bottom-5 -left-6 sm:-bottom-6 sm:-left-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl -rotate-12">🪽</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyNBTC;