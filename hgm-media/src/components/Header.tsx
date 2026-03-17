import React from 'react';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between h-20">

        {/* Left Side: Logo & Main Nav */}
        <div className="flex items-center space-x-8">
          {/* Logo */}
          <a href="/" className="flex items-center">
            <h1 className="text-3xl font-black tracking-tighter text-black uppercase">
              HGM Media
            </h1>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">News</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Data</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Research</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Pro</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Events</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Podcasts</a>
            <a href="#" className="text-sm font-semibold text-gray-800 hover:text-blue-600 transition-colors">Newsletters</a>
          </nav>
        </div>

        {/* Right Side: Search & CTA */}
        <div className="flex items-center space-x-4">
          <button className="text-gray-500 hover:text-black">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded text-sm transition-colors hidden sm:block">
            Subscribe
          </button>

          {/* Mobile Menu Button */}
          <button className="lg:hidden text-gray-800">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
