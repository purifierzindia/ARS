import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "What is the RO service visiting charge?",
      answer: "Our standard visiting charge is just ₹199. This covers the technician's visit, full system diagnosis, and minor adjustments. If any parts (like filters or membrane) need replacement, their cost will be extra."
    },
    {
      question: "How quickly can you send a technician?",
      answer: "We offer same-day service! If you book before 2 PM, our technician usually visits your home within 2-4 hours. We serve all areas of Delhi, Noida, Gurgaon, Ghaziabad, and Faridabad."
    },
    {
      question: "Do you repair all brands of RO purifiers?",
      answer: "Yes, we repair and service all major brands including Kent, Aquaguard, Pureit, Livpure, Blue Star, LG, Havells, and assembled/local RO systems."
    },
    {
      question: "What is included in the AMC Plan?",
      answer: "Our Annual Maintenance Contract (AMC) includes 3 scheduled services per year, free replacement of sediment/carbon filters (as per plan), and priority breakdown support without visiting charges."
    },
    {
      question: "Do you use genuine spare parts?",
      answer: "Absolutely. We believe in quality and transparency. We use 100% genuine and high-quality spare parts to ensure the longevity of your water purifier and the safety of your health."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-4">
            <HelpCircle className="w-4 h-4" />
            Common Questions
          </div>
          <h2 className="text-3xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-slate-500 mt-3">Everything you need to know about our services</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border rounded-xl transition-all duration-300 ${openIndex === index ? 'border-blue-200 bg-blue-50/50 shadow-sm' : 'border-slate-200 hover:border-blue-100'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left focus:outline-none"
              >
                <span className={`font-semibold text-lg ${openIndex === index ? 'text-blue-700' : 'text-slate-800'}`}>
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-blue-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400" />
                )}
              </button>
              
              <div 
                className={`grid transition-all duration-300 ease-in-out ${openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};