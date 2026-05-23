import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, Navigation, Globe } from 'lucide-react';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [successMsg, setSuccessMsg] = useState('');

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) {
      alert('All items are required.');
      return;
    }

    setSuccessMsg('Your message has been received! Our support coordinators will connect with you via email shortly.');
    
    // Clear
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');

    setTimeout(() => {
      setSuccessMsg('');
    }, 5000);
  };

  return (
    <div className="py-12 bg-slate-50/50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2 mb-12">
          <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase font-mono">Customer Care Support</span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">Connect With Support</h1>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            Have questions about hazardous material recovery, corporate liquidations, or point redemptions? Reach out.
          </p>
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Coordinates & Visual Vector map */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact detail info container */}
            <div className="bg-white border border-emerald-100 p-6 rounded-2xl shadow-xs space-y-5">
              <h3 className="font-bold text-gray-950 text-base">E-Waste Logistics Headquarters</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Our main processing and administrative offices are hosted inside the Sustainable Industrial Zone.
              </p>

              <div className="space-y-4 text-xs">
                
                {/* Physical Location */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 mt-0.5">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-gray-900">Physical Location</span>
                    <span>100 Sustainability Way, Emerald Tech Park, Indiranagar, Bengaluru, KA 560038</span>
                  </div>
                </div>

                {/* Telephone line */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 mt-0.5">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-gray-900">Telephone Hotlines</span>
                    <span>+91 (80) 2345 6789 / 1800-RECYCLE</span>
                    <span className="block text-[10px] text-gray-400">Mon-Fri (09:00 AM - 06:00 PM IST)</span>
                  </div>
                </div>

                {/* Email Support */}
                <div className="flex items-start space-x-3 text-slate-700">
                  <div className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 mt-0.5">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-bold text-gray-900">Digital Communications</span>
                    <span>support@ecowaste.org</span>
                    <span className="block text-[10px] text-gray-400">Response standard within 12 business hours</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Elegant SVG Google Map Placeholder as requested */}
            <div className="bg-white border border-emerald-100 p-4 rounded-2xl shadow-xs space-y-2">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">Geographic Eco-Hub Coordinates</span>
              
              <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden relative border border-gray-150 flex items-center justify-center">
                
                {/* Simulated Grid / Lines Map */}
                <svg className="absolute inset-0 w-full h-full text-emerald-100/70" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Rivers / Parks layout matching Bay Area layout */}
                  <path d="M-20,120 Q60,70 140,150 T310,90" fill="none" stroke="#93c5fd" strokeWidth="16" strokeLinecap="round" opacity="0.4" />
                  <ellipse cx="160" cy="90" rx="90" ry="50" fill="#a7f3d0" opacity="0.5" />
                  <circle cx="150" cy="100" r="16" fill="#10b981" opacity="0.2" className="animate-ping" />
                  <circle cx="150" cy="100" r="6" fill="#10b981" />
                </svg>

                {/* Pin pointer box */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+24px)] bg-slate-900 text-white rounded-lg p-2 shadow-xl border border-slate-700 text-[10px] space-y-0.5 pointer-events-none select-none">
                  <p className="font-bold">Eco Center HQ</p>
                  <p className="text-slate-400">Indiranagar, Bengaluru</p>
                </div>

                <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-xs text-[9px] px-2 py-0.5 rounded-sm border border-gray-250 font-mono text-gray-500 shadow-xs">
                  GPS: 12.9716° N, 77.5946° E
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-gray-500">
                <span className="flex items-center space-x-1">
                  <Navigation className="h-3 w-3 text-emerald-600 shrink-0" />
                  <span>Bengaluru, India Eco Coordinates</span>
                </span>
                <span className="font-bold text-emerald-700">Open in external map</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:col-span-7 bg-white border border-emerald-100 p-6 sm:p-8 rounded-2xl shadow-xs">
            <h3 className="font-bold text-gray-900 text-lg mb-1">Inquiry Form</h3>
            <p className="text-xs text-gray-500 mb-6">Dispatch messages directly to our support queues. Our operational team handles review cycles.</p>

            {successMsg && (
              <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl mb-6 flex items-start space-x-2.5">
                <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleMessageSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Contact Name */}
                <div className="space-y-1">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-gray-700 block">Your Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-gray-700 block">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="space-y-1">
                <label htmlFor="contact-subject" className="text-xs font-semibold text-gray-700 block">Inquiry Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Bulk Office laptop liquidation points calculation"
                  className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>

              {/* Detailed message */}
              <div className="space-y-1">
                <label htmlFor="contact-message" className="text-xs font-semibold text-gray-700 block">Detailed Messages</label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Provide precise details here. Mention device types, weights, locations, or redemption difficulties..."
                  rows={4}
                  className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Inquiry Message</span>
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
