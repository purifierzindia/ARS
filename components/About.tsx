import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            About Aquafresh RO Shop
            <span className="block text-lg text-blue-600 mt-2 font-medium">by FLOWLIFE RO</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            We are Delhi NCR's most trusted water purification experts. <strong>Aquafresh RO Shop, powered by FLOWLIFE RO</strong>, 
            specializes in providing <strong>RO Service in Delhi</strong>, <strong>RO Repair in Noida</strong>, 
            and <strong>Water Purifier Installation in Gurgaon</strong>. 
            Our certified technicians cover all areas including Ghaziabad and Faridabad. 
            Our mission is to ensure every household has access to pure, safe, and healthy drinking water 
            through affordable technology and prompt doorstep service.
          </p>
        </div>
      </div>
    </section>
  );
};