
import React from 'react';
import { Phone, Wrench, ShieldCheck, Clock, Award, ChevronRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-to-b from-blue-50 to-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold text-sm mb-6">
              <span className="animate-pulse w-2 h-2 bg-blue-600 rounded-full"></span>
              #1 Rated RO Service in Delhi NCR
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Expert RO Service <br />
              <span className="text-blue-600">@ Just ₹99</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto md:mx-0">
              Is your RO filter not working? Get same-day doorstep repair, filter change, and maintenance for all RO brands.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-8">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Clock className="w-5 h-5 text-blue-500" />
                60 Min Response
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <ShieldCheck className="w-5 h-5 text-blue-500" />
                Genuine Spares
              </div>
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Wrench className="w-5 h-5 text-blue-500" />
                All Brands
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href={`tel:${CONTACT_INFO.phone}`} className="w-full sm:w-auto">
                <Button variant="primary" size="lg" fullWidth className="gap-2 shadow-lg shadow-blue-600/20">
                  <Phone className="w-5 h-5" />
                  Call Expert Now
                </Button>
              </a>
              <Button
                onClick={scrollToContact}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto gap-2 border-2 border-blue-600 text-blue-700 hover:bg-blue-50 font-bold shadow-md bg-white"
              >
                Request Callback
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="mt-4 flex items-center justify-center md:justify-start gap-2 text-sm text-slate-500">
               <span className="w-2 h-2 rounded-full bg-green-500"></span>
               <span>Available now in Delhi NCR</span>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="flex-1 relative w-full max-w-lg md:max-w-none">
            <div className="absolute inset-0 bg-blue-600 rounded-full blur-3xl opacity-10 animate-pulse"></div>
            <img 
              src="https://i.postimg.cc/kghsccyN/Blue-And-White-Modern-Business-Loan-Facebook-Ad-(1).png" 
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop";
                e.currentTarget.onerror = null; // Prevent infinite loop
              }}
              alt="Professional RO Technician Service" 
              className="relative z-10 w-full h-auto rounded-2xl shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-300 object-cover aspect-square"
            />
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-4 md:bottom-10 md:-left-10 bg-white p-4 rounded-xl shadow-xl z-20 border border-slate-100">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">Quality Service</p>
                  <p className="text-sm text-slate-500">Experienced Technicians</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
