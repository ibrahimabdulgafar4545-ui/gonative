import React from 'react';

const CTACard = () => {
  return (
    <div className="w-full max-w-[720px] mx-auto px-4 py-10 sm:py-12 md:py-14 lg:py-16 bg-slate-950">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-50 via-amber-50 to-orange-50 shadow-xl sm:shadow-2xl border border-amber-200/50">
        <div className="absolute inset-0 opacity-30 sm:opacity-40 pointer-events-none">
          <svg
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="none"
            viewBox="0 0 1200 120"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,0V40C80,70,160,90,240,85C320,80,400,60,480,55C560,50,640,70,720,80C800,90,880,80,960,65C1040,50,1120,40,1200,45V0Z"
              fill="#ffffff"
              fillOpacity="0.65"
            />
            <path
              d="M0,0V25C120,55,240,65,360,60C480,55,600,35,720,40C840,45,960,65,1080,60C1200,55,1320,30,1440,35V0Z"
              fill="#ffffff"
              fillOpacity="0.45"
            />
          </svg>
        </div>

        <div className="relative z-10 px-5 sm:px-8 md:px-10 lg:px-12 pt-10 sm:pt-12 md:pt-14 lg:pt-16 pb-8 sm:pb-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight tracking-tight mb-8 sm:mb-10 md:mb-12">
            Make your <span className="text-black font-black">Bitcoin</span>
            <br className="sm:hidden" />
            work for <span className="text-black font-black">you</span>
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 md:gap-6 mb-8 sm:mb-10 md:mb-12">
            <button className="w-full sm:w-auto px-7 sm:px-8 md:px-10 py-3.5 sm:py-4 bg-black text-white font-semibold text-base sm:text-[1.05rem] rounded-xl shadow-lg hover:bg-gray-900 transition-all duration-300 active:scale-[0.98]">
              Contact our Team
            </button>

            <button className="w-full sm:w-auto px-7 sm:px-8 md:px-10 py-3.5 sm:py-4 border-2 border-black text-black font-semibold text-base sm:text-[1.05rem] rounded-xl hover:bg-black/5 active:bg-black/10 transition-all duration-300">
              Read Docs (Soon)
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-amber-500 px-5 sm:px-7 md:px-9 lg:px-10 py-8 sm:py-9 md:py-10">
          <div className="max-w-3xl mx-auto">
            <p className="text-white text-base sm:text-lg md:text-xl font-medium mb-5 sm:mb-6 text-center leading-relaxed">
              Subscribe to our newsletter to get latest news about Native
            </p>

            <form className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 sm:px-5 py-3.5 rounded-xl bg-white/95 border border-orange-300/60 focus:outline-none focus:ring-2 focus:ring-orange-400/50 focus:border-orange-400/40 text-gray-900 placeholder-gray-500 text-base transition-all"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 sm:px-10 py-3.5 bg-black text-white font-semibold rounded-xl hover:bg-gray-900 active:scale-[0.98] transition-all duration-300 shadow-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTACard;