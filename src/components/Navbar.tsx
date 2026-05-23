import React from 'react';
import { Leaf, LogIn, UserPlus, FileText, Truck, LayoutDashboard, PhoneCall, LogOut, User as UserIcon, MapPin } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, currentUser, onLogout }: NavbarProps) {
  const items = [
    { id: 'home', label: 'Home', icon: Leaf },
    { id: 'centres', label: 'Recycling Centres', icon: MapPin },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const gotToDashboard = () => {
    if (!currentUser) {
      setCurrentPage('login');
    } else if (currentUser.role === 'admin') {
      setCurrentPage('admin-dashboard');
    } else {
      setCurrentPage('user-dashboard');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-emerald-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <button 
            type="button"
            onClick={() => setCurrentPage('home')} 
            className="flex items-center space-x-2 text-emerald-700 font-bold text-xl cursor-pointer select-none group focus:outline-hidden"
          >
            <div className="p-2 bg-emerald-50 rounded-lg group-hover:bg-emerald-100 transition-colors">
              <Leaf className="h-6 w-6 text-emerald-600 animate-pulse" />
            </div>
            <span className="font-sans tracking-tight">Eco<span className="text-emerald-500 font-medium">Waste</span></span>
          </button>

          {/* Nav Links */}
          <nav className="hidden md:flex space-x-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Logged in views link */}
            {currentUser && currentUser.role === 'user' && (
              <>
                <button
                  type="button"
                  onClick={() => setCurrentPage('submit')}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === 'submit'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/50'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>Submit E-Waste</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('pickup')}
                  className={`flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    currentPage === 'pickup'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/50'
                  }`}
                >
                  <Truck className="h-4 w-4" />
                  <span>Pickup Request</span>
                </button>
              </>
            )}
          </nav>

          {/* User Session Action Area */}
          <div className="flex items-center space-x-3">
            {currentUser ? (
              <div className="flex items-center space-x-3">
                {/* Score badge for users */}
                {currentUser.role === 'user' && (
                  <div className="hidden sm:flex flex-col items-end mr-1 text-right">
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Eco Balance</span>
                    <span className="text-sm font-bold text-emerald-600">{currentUser.rewardPoints} Pts</span>
                  </div>
                )}
                
                {/* Control Panel / Dashboard switch */}
                <button
                  type="button"
                  onClick={gotToDashboard}
                  className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border border-emerald-100 text-xs font-semibold hover:bg-emerald-50 text-emerald-700 transition-colors ${
                    ['user-dashboard', 'admin-dashboard'].includes(currentPage) ? 'bg-emerald-50 border-emerald-200' : ''
                  }`}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>{currentUser.role === 'admin' ? 'Admin Hub' : 'My Dashboard'}</span>
                </button>

                {/* Profile Avatar Trigger / Logged in indicator */}
                <div className="flex items-center space-x-1 px-2.5 py-1.5 bg-gray-50 rounded-lg text-xs font-medium text-gray-700 border border-gray-100">
                  <UserIcon className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="max-w-[70px] truncate sm:max-w-[125px]">{currentUser.name}</span>
                </div>

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign Out"
                  className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                >
                  <LogOut className="h-4.5 w-4.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage('login')}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Login</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentPage('register')}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 shadow-xs transition-colors"
                >
                  <UserPlus className="h-4 w-4" />
                  <span>Register</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile quick navigations sub bar */}
        <div className="flex md:hidden border-t border-gray-100 py-2 justify-between text-xs overflow-x-auto space-x-1">
          <button 
            type="button" 
            onClick={() => setCurrentPage('home')}
            className={`px-3 py-1 rounded-md ${currentPage === 'home' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
          >
            Home
          </button>
          <button 
            type="button" 
            onClick={() => setCurrentPage('centres')}
            className={`px-3 py-1 rounded-md ${currentPage === 'centres' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
          >
            Centres
          </button>
          <button 
            type="button" 
            onClick={() => setCurrentPage('contact')}
            className={`px-3 py-1 rounded-md ${currentPage === 'contact' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
          >
            Contact
          </button>
          {currentUser && currentUser.role === 'user' && (
            <>
              <button 
                type="button" 
                onClick={() => setCurrentPage('submit')}
                className={`px-3 py-1 rounded-md ${currentPage === 'submit' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
              >
                Submit E-Waste
              </button>
              <button 
                type="button" 
                onClick={() => setCurrentPage('pickup')}
                className={`px-3 py-1 rounded-md ${currentPage === 'pickup' ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
              >
                Pickup
              </button>
            </>
          )}
          {currentUser && (
            <button 
              type="button" 
              onClick={gotToDashboard}
              className={`px-3 py-1 rounded-md ${['user-dashboard', 'admin-dashboard'].includes(currentPage) ? 'bg-emerald-50 text-emerald-700 font-medium' : 'text-gray-500'}`}
            >
              Dashboard
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
