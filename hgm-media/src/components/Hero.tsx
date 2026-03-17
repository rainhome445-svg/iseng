import React from 'react';

const Hero = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-8">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Left/Main Content: Hero Article */}
        <div className="w-full lg:w-2/3">
          <div className="relative group cursor-pointer overflow-hidden rounded-lg">
            {/* Placeholder Image */}
            <div className="w-full h-[400px] md:h-[500px] bg-gray-300 relative group-hover:scale-105 transition-transform duration-500 ease-in-out">
              <img
                src="https://images.unsplash.com/photo-1621416894569-0f39ed31d247?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
                alt="Crypto Hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>

            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
               <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 uppercase rounded-sm mb-3 inline-block">
                Breaking
               </span>
               <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3">
                 HGM Media Reports Surge in Institutional Crypto Investments
               </h2>
               <p className="text-gray-200 text-sm md:text-base mb-4 max-w-2xl line-clamp-2">
                 The latest data from HGM Media Research shows a massive influx of capital into digital asset products, marking a significant turning point for the industry in Q3.
               </p>
               <div className="flex items-center space-x-2 text-gray-300 text-sm">
                 <span className="font-semibold text-white">By Frank Chaparro</span>
                 <span>•</span>
                 <span>5 hours ago</span>
               </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Latest News List */}
        <div className="w-full lg:w-1/3 flex flex-col">
          <div className="border-b-2 border-black mb-4 pb-2">
            <h3 className="text-xl font-black uppercase text-gray-900 tracking-tight">Latest News</h3>
          </div>

          <div className="flex-1 flex flex-col justify-between space-y-4">
            {/* News Item 1 */}
            <div className="flex flex-col group cursor-pointer border-b border-gray-100 pb-4">
              <span className="text-xs text-blue-600 font-bold uppercase mb-1">Markets</span>
              <h4 className="text-gray-900 font-bold text-lg leading-snug group-hover:text-blue-600 transition-colors">
                Bitcoin surges past $64,000 as spot ETF inflows continue to mount
              </h4>
              <span className="text-gray-500 text-xs mt-2">1 hr ago</span>
            </div>

            {/* News Item 2 */}
            <div className="flex flex-col group cursor-pointer border-b border-gray-100 pb-4">
              <span className="text-xs text-blue-600 font-bold uppercase mb-1">Policy</span>
              <h4 className="text-gray-900 font-bold text-lg leading-snug group-hover:text-blue-600 transition-colors">
                SEC delays decision on Ethereum spot ETFs, extending timeline
              </h4>
              <span className="text-gray-500 text-xs mt-2">2 hrs ago</span>
            </div>

            {/* News Item 3 */}
            <div className="flex flex-col group cursor-pointer border-b border-gray-100 pb-4">
              <span className="text-xs text-blue-600 font-bold uppercase mb-1">DeFi</span>
              <h4 className="text-gray-900 font-bold text-lg leading-snug group-hover:text-blue-600 transition-colors">
                Uniswap foundation proposes fee mechanism overhaul in governance vote
              </h4>
              <span className="text-gray-500 text-xs mt-2">3 hrs ago</span>
            </div>

            {/* News Item 4 */}
            <div className="flex flex-col group cursor-pointer pb-2">
              <span className="text-xs text-blue-600 font-bold uppercase mb-1">Funding</span>
              <h4 className="text-gray-900 font-bold text-lg leading-snug group-hover:text-blue-600 transition-colors">
                Web3 gaming studio raises $15 million in seed round led by a16z
              </h4>
              <span className="text-gray-500 text-xs mt-2">5 hrs ago</span>
            </div>

             <a href="#" className="text-blue-600 font-semibold text-sm hover:underline mt-2 inline-block">
               View All News →
             </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
