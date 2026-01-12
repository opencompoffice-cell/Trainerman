
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center items-center space-x-4 mb-6">
           <div className="h-px w-12 bg-slate-700"></div>
           <span className="text-white font-semibold">WIFI WIEN KI</span>
           <div className="h-px w-12 bg-slate-700"></div>
        </div>
        <p className="text-sm max-w-lg mx-auto leading-relaxed">
          Powered by Gemini 2.5 Flash Image. This platform is dedicated to the creative integration of the WIFI Wien brand into AI-generated art.
        </p>
        <div className="mt-8 pt-8 border-t border-slate-800 text-xs">
          © {new Date().getFullYear()} WIFI Wien. All rights reserved. Professional Creative Division.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
