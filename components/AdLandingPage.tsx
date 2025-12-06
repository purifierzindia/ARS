import React from 'react';
import { Droplets, Phone, ShieldCheck, Clock, CheckCircle2, Star } from 'lucide-react';
import { ContactForm } from './ContactForm';
import { CONTACT_INFO } from '../constants';

export const AdLandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Simplified Header - No Menu to prevent distraction */}
      <header className="bg-white shadow-sm py-4 sticky top-0 z-50">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-full">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-900 leading-none block">Aquafresh</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase">by FLOWLIFE RO</span>
            </div>
          </div>
          <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-green-600 transition-colors animate-pulse">
            <Phone className="w-4 h-4" />
            {CONTACT_INFO.phoneDisplay}
          </a>
        </div>
      </header>

      {/* Hero Section with Form */}
      <section className="bg-blue-700 pb-12 pt-8 md:pt-16 md:pb-24 relative overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-900 rounded-full blur-3xl opacity-40 translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
            
            {/* Left Content */}
            <div className="flex-1 text-white pt-4">
              <div className="inline-flex items-center gap-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold mb-6">
                <Star className="w-3 h-3 fill-yellow-900" />
                Google #1 Rated Service
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight">
                RO Service <br/>
                <span className="text-blue-200">@ Just ₹199</span>
              </h1>
              
              <p className="text-blue-100 text-lg mb-8 max-w-xl">
                Get your RO repaired today by certified experts. 
                We fix all brands (Kent, Aquaguard, Pureit, etc.) with 100% genuine parts.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 bg-blue-800/50 p-3 rounded-lg border border-blue-500/30">
                  <Clock className="w-6 h-6 text-yellow-400" />
                  <div>
                    <p className="font-bold">60 Min</p>
                    <p className="text-xs text-blue-200">Arrival Time</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-blue-800/50 p-3 rounded-lg border border-blue-500/30">
                  <ShieldCheck className="w-6 h-6 text-green-400" />
                  <div>
                    <p className="font-bold">3 Month</p>
                    <p className="text-xs text-blue-200">Service Warranty</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-sm text-blue-100">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>No visiting charges if service taken</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>Genuine Price Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  <span>1000+ Happy Customers in Delhi NCR</span>
                </div>
              </div>
            </div>

            {/* Right Form Container - Reusing ContactForm logic but styled as a card */}
            <div className="w-full lg:w-[450px] bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-white/20">
              <div className="bg-yellow-50 p-4 text-center border-b border-yellow-100">
                <p className="text-yellow-800 font-bold text-sm">⚡ High Demand! Technician visiting your area.</p>
              </div>
              {/* Note: In a real app we might refactor ContactForm to accept 'simple' mode prop. 
                  For now, we render the full component but CSS will constrain it inside this box. */}
              <div className="scale-90 origin-top -mb-20 -mt-10">
                 <ContactForm />
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <footer className="bg-slate-900 text-slate-500 py-6 text-center text-sm">
        <p>© {new Date().getFullYear()} Aquafresh RO Shop by FLOWLIFE RO.</p>
        <p className="mt-1">Delhi • Noida • Gurgaon • Ghaziabad • Faridabad</p>
      </footer>
    </div>
  );
};