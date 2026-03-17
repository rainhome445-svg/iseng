import React from 'react';

const NewsGrid = () => {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-8">

        {/* Main Content Area: Grid */}
        <div className="w-full lg:w-3/4">
          <div className="flex justify-between items-end border-b-2 border-black pb-2 mb-6">
            <h2 className="text-2xl font-black uppercase tracking-tight text-gray-900">Trending Now</h2>
            <a href="#" className="text-sm font-semibold text-blue-600 hover:underline">See all</a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {/* Grid Item 1 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1621504450181-5d356f61d307?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">Data</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    HGM Media Research: Stablecoin supply hits new all-time high
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    An analysis of on-chain data shows unprecedented growth in fiat-backed stablecoins.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By HGM Research</span>
                  <span>10h ago</span>
                </div>
              </div>
            </div>

            {/* Grid Item 2 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1639762681485-074b7f4ec651?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">NFTs</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    Yuga Labs announces new virtual world initiative
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    The creator of Bored Apes is expanding its metaverse ambitions with a new funding round.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By Sarah Hughes</span>
                  <span>12h ago</span>
                </div>
              </div>
            </div>

            {/* Grid Item 3 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">Regulation</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    European Union finalizes MiCA framework implementation
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    Crypto firms in Europe prepare for the new sweeping regulatory changes.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By Alex Smith</span>
                  <span>15h ago</span>
                </div>
              </div>
            </div>

             {/* Grid Item 4 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">Enterprise</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    BlackRock CEO signals growing interest in tokenization
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    Larry Fink stated that the next generation of markets will be built on blockchain technology.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By John Doe</span>
                  <span>1d ago</span>
                </div>
              </div>
            </div>

             {/* Grid Item 5 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1605792657660-596af9009e82?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">Security</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    Cross-chain bridge suffers $20 million exploit
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    Security researchers identify a vulnerability in the smart contract validation logic.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By Jane Roe</span>
                  <span>1d ago</span>
                </div>
              </div>
            </div>

             {/* Grid Item 6 */}
            <div className="flex flex-col group cursor-pointer border rounded-md overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
              <div className="h-48 bg-gray-200 w-full relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1624996379697-f01d168b1a52?auto=format&fit=crop&w=600&q=80"
                  alt="Thumbnail"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col flex-1 justify-between">
                <div>
                  <span className="text-xs text-blue-600 font-bold uppercase mb-2 block">Opinion</span>
                  <h3 className="text-gray-900 font-bold text-lg leading-snug mb-2 group-hover:text-blue-600 transition-colors">
                    Why Layer 2 scaling is the only path forward for Ethereum
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    An op-ed discussing the trade-offs of monolithic vs modular blockchain designs.
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between text-gray-500 text-xs">
                  <span>By Vitalik Guest</span>
                  <span>1d ago</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Right Sidebar: Promo/Ads/Pro Section */}
        <div className="w-full lg:w-1/4">
           <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 sticky top-24">
             <div className="mb-4">
               <h3 className="text-2xl font-black uppercase text-gray-900">HGM Media <span className="text-blue-600">Pro</span></h3>
               <p className="text-sm text-gray-600 mt-2">
                 Institutional-grade digital asset research and data. Access exclusive reports, deep dives, and market maps.
               </p>
             </div>
             <ul className="text-sm space-y-3 mb-6 text-gray-800">
               <li className="flex items-start">
                 <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 Daily Research Notes
               </li>
               <li className="flex items-start">
                 <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 Data Dashboards
               </li>
               <li className="flex items-start">
                 <svg className="h-5 w-5 text-blue-600 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                 </svg>
                 Exclusive Analyst Calls
               </li>
             </ul>
             <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors">
               Unlock Pro Access
             </button>
           </div>
        </div>

      </div>
    </section>
  );
};

export default NewsGrid;
