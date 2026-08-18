
import React, { useState } from 'react';
import { Phone, MapPin, Send, Clock, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, WEB3FORMS_ACCESS_KEY } from '../constants';
import { Button } from './Button';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    interest: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fallback data to ensure dropdowns always have options
  const areas = CONTACT_INFO.serviceAreas && CONTACT_INFO.serviceAreas.length > 0 
    ? CONTACT_INFO.serviceAreas 
    : ["Delhi", "Noida", "Ghaziabad", "Gurgaon", "Faridabad"];

  const services = [
    "RO Service Visit (@ ₹99)",
    "Aroma (Black) - ₹6,499",
    "Aroma (Pink) - ₹6,999",
    "Swift (White) - ₹5,499",
    "Swift (Black) - ₹5,499",
    "Omega (White) - ₹4,499",
    "Omega (Black) - ₹4,999",
    "A-Star - ₹5,499",
    "Sage (White) - ₹5,999",
    "Sage (Black) - ₹5,999",
    "Curvv (White) - ₹5,999",
    "Curvv (Black) - ₹5,999",
    "Glanza - ₹6,499",
    "Era - ₹6,999",
    "Innovica - ₹7,999",
    "Genius - ₹7,499",
    "Aqua C3 (UTC Under-Counter) - ₹8,999",
    "RO Repair / Membrane Replacement",
    "RO Installation / Relocation",
    "Annual Maintenance AMC Plan"
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    if ((WEB3FORMS_ACCESS_KEY as string) === "YOUR_ACCESS_KEY_HERE") {
      console.warn("Please add your Web3Forms Access Key in constants.ts to receive emails.");
      // Just simulate success for demo purposes if key is missing
      setTimeout(() => {
        setSubmitted(true);
        setIsSubmitting(false);
        setFormData({ name: '', phone: '', area: '', interest: '' });
      }, 1000);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          ...formData,
          subject: `New RO Lead: ${formData.name} - ${formData.interest}`,
          from_name: "Aquafresh RO Shop Website"
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', phone: '', area: '', interest: '' });
      } else {
        setError('Something went wrong. Please call us directly.');
      }
    } catch (err) {
      setError('Connection error. Please try again or call us.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="bg-blue-600 rounded-3xl overflow-hidden shadow-2xl">
          <div className="flex flex-col lg:flex-row">
            
            {/* Contact Info Side */}
            <div className="lg:w-1/2 p-10 md:p-16 bg-blue-700 text-white relative overflow-hidden">
               {/* Decorative Circle */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              
              <h2 className="text-3xl font-bold mb-6 relative z-10">Get In Touch</h2>
              <p className="text-blue-100 mb-10 text-lg relative z-10">
                Ready to get pure water? Fill out the form for a <strong>Quick Callback</strong>. 
                We usually respond within 10-15 minutes during business hours.
              </p>

              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4 group">
                  <div className="bg-blue-600 p-4 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm font-medium">Phone Support</p>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="text-xl font-bold hover:text-blue-200 transition-colors">
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="bg-blue-600 p-4 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm font-medium">Service Area</p>
                    <p className="text-lg font-bold">{CONTACT_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="bg-blue-600 p-4 rounded-xl group-hover:bg-blue-500 transition-colors">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-blue-200 text-sm font-medium">Warranty</p>
                    <p className="text-lg font-bold">Genuine Parts Guarantee</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-1/2 p-8 md:p-16 bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Request Callback</h3>
                <div className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-100 animate-pulse">
                  <Clock className="w-3 h-3" />
                  Wait time: ~10 mins
                </div>
              </div>
              
              {submitted ? (
                <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-2xl text-center animate-in fade-in zoom-in duration-300">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="mb-2 font-bold text-2xl">Request Sent!</div>
                  <p className="mb-6">Thank you, {formData.name}. Our expert technician will call you shortly.</p>
                  <Button 
                    variant="outline" 
                    onClick={() => setSubmitted(false)}
                    className="mx-auto"
                  >
                    Send Another Request
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      title="Please enter a valid 10-digit mobile number"
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-slate-400"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Area / City</label>
                      <select 
                        name="area"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                        value={formData.area}
                        onChange={handleChange}
                      >
                        <option value="" disabled>Select Area</option>
                        {areas.map(area => (
                          <option key={area} value={area}>{area}</option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Service Type</label>
                      <select 
                        name="interest"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
                        value={formData.interest}
                        onChange={handleChange}
                      >
                        <option value="" disabled>Select Service</option>
                        {services.map(service => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {error && (
                    <div className="text-red-500 text-sm text-center font-medium bg-red-50 p-2 rounded">
                      {error}
                    </div>
                  )}

                  <Button 
                    type="submit" 
                    variant="primary" 
                    fullWidth 
                    size="lg" 
                    className="mt-4 gap-2 shadow-lg shadow-blue-500/20"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Submit Request
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-slate-400 text-center mt-4">
                    Your details are safe with us. By submitting, you agree to receive a callback.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
