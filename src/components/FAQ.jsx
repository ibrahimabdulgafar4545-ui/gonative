import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is Native?",
      answer: "Native is the most advanced Bitcoin interoperability protocol that brings real BTC into DeFi—securely, simply, and without compromise. It enables non-custodial, trust-minimized access to Bitcoin on chains like Sui, using nBTC as a 1:1 backed representation of BTC."
    },
    {
      question: "How Native helps you to earn yield with a single click?",
      answer: "Through BYield — Native's one-click Bitcoin Yield Hub. Deposit BTC (or nBTC), select a yield opportunity, and start earning instantly. No complex DeFi steps, no bridging or wrapping required — your Bitcoin stays non-custodial while earning yield from lending, liquidity provision, and protocol incentives."
    },
    {
      question: "What is BYield?",
      answer: "BYield is Native’s Bitcoin Yield Hub: a simple dashboard where users earn yield on their BTC without dealing with DeFi complexities. Just connect, deposit, and earn — powered by Native's trust-minimized architecture on Sui for fast, low-cost transactions."
    },
    {
      question: "How does Native bring BTC to DeFi without bridges?",
      answer: "Native uses trust-minimized interoperability with cryptographic proofs (SPV verification + decentralized dWallets via 2PC-MPC). nBTC is minted directly from real BTC without centralized bridges or custodians, keeping full Bitcoin security while enabling DeFi composability on Sui."
    },
    {
      question: "Is it safe?",
      answer: "Yes — Native is designed with Bitcoin-level security in mind. It uses non-custodial dWallets, on-chain verification via light-client proofs, and avoids centralized custodians or risky bridges. nBTC maintains 1:1 backing redeemable via trust-minimized mechanisms."
    },
    {
      question: "Is nBTC backed 1:1 by BTC?",
      answer: "Yes, nBTC is a non-custodial, trust-minimized token pegged 1:1 to real BTC. Each nBTC is backed by actual BTC locked in decentralized smart-contract wallets, verifiable on-chain with SPV proofs for transparency and redeemability."
    },
    {
      question: "Why use Native over other BTC protocols?",
      answer: "Native stands out with true non-custodial minting (no bridges, no wrappers, no custodians), direct Bitcoin verification on Sui, one-click yield via BYield, and focus on maximum security + decentralization. It avoids common risks in wrapped BTC (wBTC, cbBTC) or optimistic bridges while enabling real BTCFi composability."
    },
    {
      question: "Where does the yield come from?",
      answer: "Yield comes from DeFi lending markets, liquidity provision fees, Native's bootstrap incentives, and rewards from partner protocols seeking Bitcoin liquidity. BYield aggregates the best opportunities, so your BTC earns passively through on-chain activities without selling or bridging."
    },
    {
      question: "What is the utility of the Beelievers NFT?",
      answer: "Beelievers NFTs represent support for Native's BTCFi vision. Holders get priority access to new features, early product launches, potential protocol rewards (e.g., BYield revenue share), and future incentive programs tied to ecosystem growth. It's more than art — it's membership in the BTCFi movement."
    }
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-16 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 rounded-2xl border border-slate-800/50 shadow-2xl">
      <div className="text-center mb-12">
        <div className="inline-block px-8 py-3 rounded-full bg-slate-800/60 border border-slate-700 mb-6">
          <span className="text-slate-300 font-medium">FAQs</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-400 bg-clip-text text-transparent tracking-tight">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className={`rounded-xl overflow-hidden border border-slate-700/60 transition-all duration-300 ${
              openIndex === index ? 'bg-slate-800/60 shadow-xl' : 'bg-slate-900/40 hover:bg-slate-800/50'
            }`}
          >
            <button
              onClick={() => toggle(index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
            >
              <span className="text-lg md:text-xl font-semibold text-slate-100 group-hover:text-orange-300 transition-colors">
                {faq.question}
              </span>
              <span className="text-2xl font-bold text-orange-400 ml-4 flex-shrink-0">
                {openIndex === index ? '−' : '+'}
              </span>
            </button>

            <div
              className={`px-6 pb-5 overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-slate-300 leading-relaxed text-base">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center text-slate-500 text-sm italic">
        Still have questions? Reach out on X @goNativeCC or check docs.gonative.cc
      </div>
    </div>
  );
};

export default FAQ;