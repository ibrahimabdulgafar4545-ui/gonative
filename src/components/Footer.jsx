import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-slate-300 border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        {/* Top section with logo + links */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 sm:gap-10 md:gap-0">
          {/* Logo / Brand */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-400 flex items-center justify-center text-white font-bold text-xl">
                N
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">Native</span>
            </div>
            <p className="text-slate-500 text-sm">Bitcoin, unlocked.</p>
          </div>

          {/* Navigation columns */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 md:gap-16 lg:gap-24">
            {/* Developers */}
            <div className="text-center sm:text-left">
              <h3 className="text-orange-400 font-semibold mb-4 uppercase tracking-wider text-sm">
                Developers
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="hover:text-orange-300 transition-colors">
                    Docs (coming soon)
                  </a>
                </li>
                <li>
                  <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="hover:text-orange-300 transition-colors">
                    Github
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="text-center sm:text-left">
              <h3 className="text-orange-400 font-semibold mb-4 uppercase tracking-wider text-sm">
                Company
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="#" className="hover:text-orange-300 transition-colors">
                    Team
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-300 transition-colors">
                    Blogs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-orange-300 transition-colors">
                    Brand Kit
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social icons */}
        <div className="flex justify-center gap-6 mt-8 sm:mt-12 md:mt-16">
          <a href="https://x.com/goNativeCC" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 transition-colors text-xl sm:text-2xl">
            𝕏
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 transition-colors text-xl sm:text-2xl">
            ✈️
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 transition-colors text-xl sm:text-2xl">
            💬
          </a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-orange-400 transition-colors text-xl sm:text-2xl">
            ▶️
          </a>
        </div>

        {/* Bottom slogan */}
        <div className="mt-8 sm:mt-12 md:mt-16 text-center">
          <p className="text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 opacity-30 tracking-widest select-none">
            GO NATIVE
          </p>
        </div>

        {/* Optional copyright */}
        <div className="mt-6 sm:mt-8 text-center text-slate-600 text-sm">
          © {new Date().getFullYear()} Native. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;