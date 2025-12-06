
import React from 'react';
import { Droplets } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 pb-24 md:pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <div className="bg-slate-800 p-2 rounded-full">
              <Droplets className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white leading-tight">Aquafresh RO Shop</h3>
              <p className="text-[10px] uppercase tracking-wider text-blue-400 font-bold mb-1">by FLOWLIFE RO</p>
              <p className="text-xs text-slate-500">Pure Water, Pure Health</p>
            </div>
          </div>

          <div className="flex gap-6 text-sm font-medium">
            <a href="/" className="hover:text-blue-400 transition-colors">Home</a>
            <a href="/#services" className="hover:text-blue-400 transition-colors">Services</a>
            <a href="/#contact" className="hover:text-blue-400 transition-colors">Contact</a>
            {/* Added link for the Ad Landing Page */}
            <a href="/offer" className="text-yellow-400 hover:text-yellow-300 transition-colors font-bold">Partner Offer</a>
          </div>

        </div>
        
        {/* SEO Keywords Block */}
        <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-xs text-slate-600 mb-2">
              <strong>Serving Areas:</strong> RO Service in Delhi • RO Repair Noida • Water Purifier Service Gurgaon • 
              RO Installation Ghaziabad • RO AMC Faridabad • East Delhi • West Delhi • South Delhi • North Delhi • Greater Noida
            </p>
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Aquafresh RO Shop by FLOWLIFE RO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
