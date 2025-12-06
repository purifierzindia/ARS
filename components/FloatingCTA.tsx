import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 w-full z-50 md:hidden flex shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
      <a 
        href={`tel:${CONTACT_INFO.phone}`} 
        className="flex-1 bg-white text-blue-600 flex flex-col items-center justify-center py-3 border-t border-slate-200 active:bg-slate-50"
      >
        <Phone className="w-6 h-6 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">Call Now</span>
      </a>
      <a 
        href={CONTACT_INFO.whatsappLink} 
        target="_blank" 
        rel="noreferrer" 
        className="flex-1 bg-green-500 text-white flex flex-col items-center justify-center py-3 active:bg-green-600"
      >
        <MessageCircle className="w-6 h-6 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">WhatsApp</span>
      </a>
    </div>
  );
};