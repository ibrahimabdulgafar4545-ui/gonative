import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ChevronLeft, ChevronRight } from 'lucide-react';

const mockVaults = [
  { name: 'Magma Finance', icon: '🌋', type: 'DEX', labels: ['Boosted', 'Farming'], apy: '11.71%', tvl: 'High', action: true },
  { name: 'Bucket protocol', icon: '🪣', type: 'Stablecoin', labels: ['Boosted', 'Farming'], apy: '5.71%', tvl: 'Medium', action: true, info: true },
  { name: 'Navi Protocol Vault', icon: '📈', type: 'Lending', labels: ['Boosted', 'Farming'], apy: '10.71%', tvl: 'High', action: true },
  { name: 'Bima', icon: '🐝', type: 'Stablecoin', labels: ['Boosted', 'Farming'], apy: '1.44%', tvl: 'Low', action: true },
  { name: 'Patara Vault', icon: '🛡️', type: 'LST', labels: ['Boosted', 'Farming'], apy: '9.71%', tvl: 'Medium', action: true },
  { name: 'Kai Finance', icon: '🌊', type: 'Strategies', labels: ['Boosted', 'Farming'], apy: '2.71%', tvl: 'Low', action: true },
  { name: 'Nemo Protocol', icon: '🐟', type: 'Lending', labels: ['Boosted', 'Farming'], apy: '5.71%', tvl: 'Medium', action: true },
  { name: 'VoloSul', icon: '🔄', type: 'Restaking', labels: ['Boosted', 'Farming'], apy: '2.71%', tvl: 'Low', action: true },
  { name: 'Momentum', icon: '⚡', type: 'DEX', labels: ['Boosted', 'Farming'], apy: '0.56%', tvl: 'Low', action: true },
];

const Markets = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(mockVaults.length / itemsPerPage);
  const paginatedVaults = mockVaults.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            Markets
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 min-w-[220px]">
              <input
                type="text"
                placeholder="Search vaults..."
                className="w-full pl-10 pr-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            </div>

            <div className="relative min-w-[180px]">
              <select className="w-full pl-4 pr-10 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white appearance-none focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition">
                <option>Top APY</option>
                <option>High TVL</option>
                <option>Boosted Only</option>
                <option>All Vaults</option>
              </select>
              <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
            </div>
          </div>
        </div>

        <div className="bg-gray-900/70 border border-gray-800 rounded-xl overflow-hidden backdrop-blur-sm">
          <div className="hidden md:block">
            <table className="w-full text-left">
              <thead className="bg-gray-800/60">
                <tr className="text-gray-400 text-xs sm:text-sm uppercase tracking-wider">
                  <th className="px-5 py-4 sm:px-6">Vault</th>
                  <th className="px-5 py-4 sm:px-6">Type</th>
                  <th className="px-5 py-4 sm:px-6">Labels</th>
                  <th className="px-5 py-4 sm:px-6">7d APY</th>
                  <th className="px-5 py-4 sm:px-6">TVL</th>
                  <th className="px-5 py-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {paginatedVaults.map((vault, index) => (
                  <motion.tr
                    key={index}
                    className="hover:bg-gray-800/40 transition-colors"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                  >
                    <td className="px-5 py-4 sm:px-6 font-medium flex items-center gap-3">
                      <span className="text-2xl sm:text-3xl">{vault.icon}</span>
                      <div>
                        {vault.name}
                        {vault.info && <span className="ml-1.5 text-xs text-gray-500">(i)</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4 sm:px-6 text-gray-300">{vault.type}</td>
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex flex-wrap gap-1.5">
                        {vault.labels.map((label, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 bg-orange-600/30 text-orange-300 text-xs rounded-full inline-flex items-center gap-1"
                          >
                            ↑ {label}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-4 sm:px-6 text-green-400 font-medium">{vault.apy}</td>
                    <td className="px-5 py-4 sm:px-6">
                      <div className="w-20 sm:w-24 h-1.5 sm:h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-orange-500 transition-all"
                          style={{ width: vault.tvl === 'High' ? '90%' : vault.tvl === 'Medium' ? '60%' : '30%' }}
                        />
                      </div>
                    </td>
                    <td className="px-5 py-4 sm:px-6 text-right flex justify-end gap-2 sm:gap-3">
                      <button className="min-w-[90px] px-4 sm:px-5 py-2 bg-orange-500 hover:bg-orange-600 text-black font-medium rounded-lg transition text-sm sm:text-base">
                        Deposit
                      </button>
                      <button className="min-w-[90px] px-4 sm:px-5 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition text-sm sm:text-base">
                        Withdraw
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-gray-800">
            {paginatedVaults.map((vault, index) => (
              <motion.div
                key={index}
                className="p-5 sm:p-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="text-3xl sm:text-4xl">{vault.icon}</span>
                    <div>
                      <div className="font-semibold text-base sm:text-lg">{vault.name}</div>
                      <div className="text-sm text-gray-400">{vault.type}</div>
                    </div>
                  </div>
                  {vault.info && <span className="text-xs text-gray-500 mt-1">(i)</span>}
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {vault.labels.map((label, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-orange-600/30 text-orange-300 text-xs rounded-full inline-flex items-center gap-1"
                    >
                      ↑ {label}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-5 mb-5 text-sm">
                  <div>
                    <div className="text-gray-400 mb-1">7d APY</div>
                    <div className="text-green-400 font-semibold">{vault.apy}</div>
                  </div>
                  <div>
                    <div className="text-gray-400 mb-1">TVL</div>
                    <div className="w-20 sm:w-24 h-1.5 bg-gray-700 rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-orange-500"
                        style={{ width: vault.tvl === 'High' ? '90%' : vault.tvl === 'Medium' ? '60%' : '30%' }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 py-3 px-4 bg-orange-500 hover:bg-orange-600 text-black font-medium rounded-lg transition min-h-[48px]">
                    Deposit
                  </button>
                  <button className="flex-1 py-3 px-4 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition min-h-[48px]">
                    Withdraw
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-4 sm:gap-6 py-6 border-t border-gray-800 text-sm text-gray-400">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-3 rounded-lg hover:bg-gray-800 disabled:opacity-40 transition"
            >
              <ChevronLeft size={22} />
            </button>

            <span className="font-medium">
              {currentPage} <span className="text-gray-500">of</span> {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-3 rounded-lg hover:bg-gray-800 disabled:opacity-40 transition"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Markets;