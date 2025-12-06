import React from 'react';
import { Clock, ShieldCheck, Wallet, ThumbsUp, MapPin, Wrench } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const WhyChooseUs: React.FC = () => {
  const benefits = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Same-Day Technician Visit",
      desc: "We respect your time. Book before 2 PM for same-day service."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "Genuine Filters",
      desc: "100% authentic spare parts guarantee for long-lasting performance."
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: "Affordable Charges",
      desc: "Transparent pricing with no hidden costs. Service starts @ ₹199."
    },
    {
      icon: <Wrench className="w-6 h-6" />,
      title: "All RO Brands Supported",
      desc: "Expert service for Kent, Aquaguard, Pureit, Livpure, and all other models."
    },
    {
      icon: <ThumbsUp className="w-6 h-6" />,
      title: "100+ Happy Customers",
      desc: "Trusted by families across Delhi NCR for quality and reliability."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="flex-1">
            <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Why Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">The Best Water Solution Provider in Your Area</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              At Aquafresh RO Shop, we don't just sell products; we deliver health. 
              Our commitment to quality and speed makes us the preferred choice for RO 
              service and sales in the region.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="mt-1 bg-blue-100 p-2 rounded-lg text-blue-600 shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">{benefit.title}</h4>
                    <p className="text-sm text-slate-500 leading-snug">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-slate-50 rounded-xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="text-red-500 w-5 h-5" />
                Service Areas
              </h4>
              <div className="flex flex-wrap gap-2">
                {CONTACT_INFO.serviceAreas.map(area => (
                  <span key={area} className="bg-white border border-slate-200 px-3 py-1 rounded-full text-sm text-slate-600">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 relative h-full min-h-[400px]">
             <img 
               src="https://images.unsplash.com/photo-1538300342682-cf57afb97285?auto=format&fit=crop&q=80&w=800" 
               alt="Pure Water Glass" 
               className="w-full h-full object-cover rounded-2xl shadow-xl"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl flex flex-col justify-end p-8">
               <p className="text-white text-xl font-medium italic">"Excellent service! The technician arrived within 2 hours and fixed my RO perfectly."</p>
               <p className="text-white/80 mt-2 text-sm">- Rajesh Kumar, Noida</p>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};