import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCommunityOpen, setIsCommunityOpen] = useState(false);

  const navItems = [
    { label: 'Community', hasDropdown: true },
    { label: 'Developers', href: 'https://github.com/gonative-cc' },
    { label: 'Resources', href: '#resources' },
    { label: 'Beelievers', href: '#beelievers' },
    { label: 'Blogs', href: '/blog' },
    { label: 'Team', href: '#team' },
  ];

  const communityLinks = [
    {
      label: 'X',
      href: 'https://x.com/goNativeCC',
      icon: '𝕏',
      target: '_blank',
    },
    {
      label: 'Telegram',
      href: 'https://t.me/gonativecc',
      icon: '✈️',
      target: '_blank',
    },
    {
      label: 'Discord',
      href: 'https://discord.gg/gonative',
      icon: '💬',
      target: '_blank',
    },
    {
      label: 'Newsletter',
      href: '#subscribe',
      icon: '✉️',
      target: undefined,                         // internal anchor → no _blank
    },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="bg-gradient-to-r from-orange-600/80 via-amber-500/80 to-orange-600/80 text-black text-xs sm:text-sm md:text-base font-medium py-1 sm:py-1.5 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-marquee">
          BELIEVE IN REAL BITCOIN DEFI AND BECOME BEELIEVER  • 
          BELIEVE IN REAL BITCOIN DEFI AND BECOME BEELIEVER  • 
          BELIEVE IN REAL BITCOIN DEFI AND BECOME BEELIEVER  • 
        </div>
      </div>

      <nav className="bg-black/75 backdrop-blur-xl border-b border-gray-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2 sm:gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-amber-400 rounded-lg text-black font-black text-xl sm:text-2xl shadow-md">
                ▶
              </div>
              <span className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
                Native
              </span>
            </div>

            <div className="hidden lg:flex items-center space-x-6 md:space-x-8 xl:space-x-10">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setIsCommunityOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setIsCommunityOpen(false)}
                >
                  {item.hasDropdown ? (
                    <button
                      className="flex items-center gap-1 text-gray-300 hover:text-white text-sm md:text-base font-medium transition-colors duration-200"
                      onClick={() => setIsCommunityOpen(!isCommunityOpen)}
                    >
                      {item.label}
                      <ChevronDown size={16} className={`transition-transform ${isCommunityOpen ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <a
                      href={item.href}
                      className="text-gray-300 hover:text-white text-sm md:text-base font-medium transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  )}

                  {/* Desktop dropdown */}
                  {item.hasDropdown && isCommunityOpen && (
                    <div className="absolute top-full left-0 mt-3 w-48 bg-gray-900/95 backdrop-blur-lg border border-gray-800 rounded-xl shadow-2xl py-2 z-50">
                      {communityLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="flex items-center gap-3 px-4 py-2.5 text-gray-300 hover:bg-orange-500/20 hover:text-orange-300 transition-colors"
                          target={link.target}
                          rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                        >
                          <span className="text-lg">{link.icon}</span>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>


            <div className="hidden lg:block">
              <a
                href="#testnet"
                className="
                  bg-gradient-to-r from-orange-500 to-amber-500
                  hover:from-orange-600 hover:to-amber-600
                  text-black font-semibold
                  px-5 sm:px-6 py-2.5 sm:py-3 rounded-full
                  text-sm md:text-base
                  transition-all duration-300
                  shadow-lg shadow-orange-500/30
                  hover:shadow-orange-500/50
                  hover:scale-105
                  flex items-center gap-2
                "
              >
                Try Testnet →
              </a>
            </div>

            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white p-2 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} className="sm:size-28" /> : <Menu size={24} className="sm:size-28" />}
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden bg-black/95 border-b border-gray-800/60 backdrop-blur-xl">
            <div className="px-4 sm:px-5 py-6 sm:py-8 space-y-4 sm:space-y-5">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.hasDropdown ? (
                    <>
                      <button
                        className="flex items-center justify-between w-full text-gray-200 hover:text-white text-lg sm:text-xl font-medium py-2 sm:py-3"
                        onClick={() => setIsCommunityOpen(!isCommunityOpen)}
                      >
                        {item.label}
                        <ChevronDown size={18} className={`sm:size-20 transition-transform ${isCommunityOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isCommunityOpen && (
                        <div className="pl-4 sm:pl-6 mt-1 sm:mt-2 space-y-3 sm:space-y-4">
                          {communityLinks.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              className="flex items-center gap-2 sm:gap-3 text-gray-400 hover:text-orange-300 text-base sm:text-lg transition-colors"
                              target={link.target}
                              rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
                              onClick={() => setIsOpen(false)}
                            >
                              <span className="text-lg sm:text-xl">{link.icon}</span>
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      className="block text-gray-200 hover:text-white text-lg sm:text-xl font-medium py-2 sm:py-3"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </div>
              ))}

              <div className="pt-4 sm:pt-6">
                <a
                  href="#testnet"
                  className="
                    block w-full
                    bg-gradient-to-r from-orange-500 to-amber-500
                    hover:from-orange-600 hover:to-amber-600
                    text-black font-semibold text-center text-base sm:text-lg
                    py-3 sm:py-4 rounded-full
                    transition-all duration-300
                    shadow-lg shadow-orange-500/40
                  "
                  onClick={() => setIsOpen(false)}
                >
                  Try Testnet →
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Marquee animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 55s linear infinite;
        }
        @media (max-width: 767px) {
          .animate-marquee {
            animation-duration: 30s;
          }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .animate-marquee {
            animation-duration: 40s;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;