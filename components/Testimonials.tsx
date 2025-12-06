import React from 'react';
import { Star } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Amit Sharma",
      location: "Delhi",
      text: "Bought the Copper RO for ₹3699. Amazing quality and the water taste is perfect. Installation was done the same day.",
      rating: 5
    },
    {
      name: "Priya Singh",
      location: "Gurgaon",
      text: "Very professional service. They charged exactly ₹199 for the service visit as promised. No hidden fees.",
      rating: 5
    },
    {
      name: "Rahul Verma",
      location: "Ghaziabad",
      text: "My RO was making a loud noise. The technician fixed the motor issue quickly. Highly recommended for repairs.",
      rating: 4
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">What Our Customers Say</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-200'}`} 
                  />
                ))}
              </div>
              <p className="text-slate-600 mb-6 italic">"{review.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  {review.name[0]}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900 text-sm">{review.name}</h5>
                  <span className="text-xs text-slate-500">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};