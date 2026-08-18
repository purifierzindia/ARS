import React from 'react';
import { MessageCircle, Check } from 'lucide-react';
import { SPECIAL_OFFER, CONTACT_INFO } from '../constants';
import { Button } from './Button';

export const ProductOffer: React.FC = () => {
  return (
    <section id="offer" className="py-20 bg-blue-900 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            <div className="flex-1 space-y-6">
              <div className="inline-block bg-yellow-400 text-yellow-900 font-bold px-4 py-1 rounded-full text-sm animate-bounce">
                LIMITED STOCK OFFER
              </div>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                {SPECIAL_OFFER.title} <br />
                <span className="text-blue-300">Only {SPECIAL_OFFER.price}</span>
              </h2>
              
              <div className="space-y-4">
                {SPECIAL_OFFER.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-blue-500/30 p-1 rounded-full">
                      <Check className="w-5 h-5 text-blue-200" />
                    </div>
                    <span className="text-lg text-blue-50">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noreferrer">
                  <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 border-none gap-2 font-bold w-full sm:w-auto">
                    <MessageCircle className="w-5 h-5" />
                    Order Now on WhatsApp
                  </Button>
                </a>
                <p className="mt-4 text-sm text-blue-200 opacity-80">* Prices inclusive of all taxes. Free installation in selected areas.</p>
              </div>
            </div>

            <div className="flex-1 w-full max-w-md">
              <div className="bg-white p-6 rounded-2xl shadow-2xl relative">
                <div className="absolute -top-4 -right-4 bg-red-500 text-white font-bold w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-lg z-20">
                  <span className="text-xs">SAVE</span>
                  <span className="text-lg">50%</span>
                </div>
                 <img 
                  src="https://i.postimg.cc/TY6TDV7k/IMG-20260802-WA0007(1).jpg" 
                  onError={(e) => {
                    if (e.currentTarget.src !== "/images/model-3.jpg") {
                      e.currentTarget.src = "/images/model-3.jpg";
                    } else {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=800&auto=format&fit=crop";
                    }
                  }}
                  alt="Pure Copper RO Water Purifier" 
                  className="w-full h-72 rounded-lg object-contain bg-slate-900/5 p-2"
                />
                <div className="mt-4 text-center">
                  <p className="text-slate-500 line-through text-sm">MRP: ₹7,500</p>
                  <p className="text-3xl font-bold text-slate-900">{SPECIAL_OFFER.price}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};