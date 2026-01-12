
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="gradient-bg text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex items-center space-x-3 mb-4 sm:mb-0">
          <div className="bg-white p-2 rounded-lg">
             <svg className="w-8 h-8 text-blue-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
             </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">WIFI Wien <span className="text-yellow-400">KI</span></h1>
            <p className="text-xs text-blue-200 uppercase tracking-widest font-semibold">Image Studio Pro</p>
          </div>
        </div>
        
        <nav className="flex space-x-6 text-sm font-medium">
          <a href="#" className="hover:text-yellow-400 transition-colors">Generator</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">History</a>
          <a href="#" className="hover:text-yellow-400 transition-colors">Guidelines</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
