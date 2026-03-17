import React from 'react';

const Ticker = () => {
  return (
    <div className="bg-black text-white text-xs py-2 px-4 flex items-center justify-between border-b border-gray-800">
      <div className="flex space-x-6 overflow-x-auto whitespace-nowrap hide-scrollbar">
        <span className="flex items-center space-x-1"><span className="text-gray-400">BTC</span> <span>$64,231.45</span> <span className="text-green-500">+1.2%</span></span>
        <span className="flex items-center space-x-1"><span className="text-gray-400">ETH</span> <span>$3,452.12</span> <span className="text-red-500">-0.5%</span></span>
        <span className="flex items-center space-x-1"><span className="text-gray-400">SOL</span> <span>$145.67</span> <span className="text-green-500">+3.4%</span></span>
        <span className="flex items-center space-x-1"><span className="text-gray-400">BNB</span> <span>$580.90</span> <span className="text-green-500">+0.8%</span></span>
        <span className="flex items-center space-x-1"><span className="text-gray-400">XRP</span> <span>$0.54</span> <span className="text-red-500">-1.1%</span></span>
      </div>
      <div className="hidden md:flex space-x-4">
        <a href="#" className="hover:text-gray-300">Subscribe</a>
        <a href="#" className="hover:text-gray-300">Login</a>
      </div>
    </div>
  );
};

export default Ticker;
