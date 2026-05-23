import React from 'react';
import { Leaf, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2 text-white font-bold text-xl cursor-default select-none">
              <div className="p-1.5 bg-emerald-600 rounded-lg text-white">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="font-sans tracking-tight">Eco<span className="text-emerald-400 font-medium">Waste</span></span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Leading the path towards global technological sustainability by making electronic recycling simple, secure, and rewarding.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('home')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Home Landing
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('centres')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Recycling Centres Map
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('contact')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Contact Helpdesk
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('login')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Member Log In
                </button>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={() => setCurrentPage('register')} 
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Create Account
                </button>
              </li>
            </ul>
          </div>

          {/* Recyclers Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Recycling Center</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center space-x-1.5">
                <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                <span>Mobile Devices & Tablets</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                <span>Laptops, Desktops & Servers</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                <span>CRT/LCD Industrial Monitors</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="h-1 w-1 bg-emerald-500 rounded-full"></span>
                <span>Rechargeable Lead/Lithium Batteries</span>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">Reach Details</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>100 Sustainability Way, Emerald Tech Park, Indiranagar, Bengaluru, KA 560038</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>+91 (80) 2345 6789 / 1800-RECYCLE</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-emerald-500 shrink-0" />
                <span>support@ecowaste.org</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© {currentYear} E-Waste Management System. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="hover:text-slate-400 transition-colors cursor-default">Privacy Protocol</span>
            <span className="hover:text-slate-400 transition-colors cursor-default">Terms of Agreement</span>
            <span className="hover:text-slate-400 transition-colors cursor-default">Disposal Safety standard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
