import React, { useState } from 'react';
import { User, Phone, MapPin, Mail, Lock, UserCheck, AlertCircle } from 'lucide-react';
import { User as UserItem } from '../types';
import { getUsers, saveUsers } from '../db';

interface RegisterViewProps {
  setCurrentPage: (page: string) => void;
  onRegisterSuccess: (user: UserItem) => void;
}

export default function RegisterView({ setCurrentPage, onRegisterSuccess }: RegisterViewProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // --- JS Validations as requested ---
    if (!fullName || !email || !phone || !address || !password || !confirmPassword) {
      setErrorMsg('All registration fields are strictly required.');
      return;
    }

    if (fullName.trim().length < 3) {
      setErrorMsg('Full name must be at least 3 characters long.');
      return;
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMsg('Please input a valid email address.');
      return;
    }

    // Phone format check (must be at least 8 digits)
    const phoneClean = phone.replace(/[^0-9+]/g, '');
    if (phoneClean.length < 8) {
      setErrorMsg('Please specify a valid phone contact digits count.');
      return;
    }

    if (password.length < 4) {
      setErrorMsg('Password should be at least 4 alphanumeric characters.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Security Password fields do not match. Check spelling.');
      return;
    }

    // Load static database to check duplication
    const users = getUsers();
    const cleanEmail = email.trim().toLowerCase();

    if (users.some(u => u.email.toLowerCase() === cleanEmail)) {
      setErrorMsg('This email address is already registered. Please login instead.');
      return;
    }

    // Complete registration
    const newUser: UserItem = {
      id: `user-${Date.now()}`,
      name: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      address: address.trim(),
      role: 'user',
      rewardPoints: 0, // initially zero
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);

    setSuccessMsg('Account registered successfully! Redirecting to your personal dashboard...');

    setTimeout(() => {
      onRegisterSuccess(newUser);
      setCurrentPage('user-dashboard');
    }, 1250);
  };

  return (
    <div className="py-16 bg-slate-50 relative min-h-[90vh] flex flex-col justify-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(244,244,245,0)_0%,rgba(16,185,129,0.03)_100%)] pointer-events-none"></div>
      
      <div className="max-w-xl w-full mx-auto px-4 relative">
        <div className="bg-white border border-emerald-100 p-8 rounded-2xl shadow-xl space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold font-sans text-gray-900 tracking-tight">Create E-Waste Account</h2>
            <p className="text-xs text-gray-500">Register in under two minutes to start recycling and earning rewards.</p>
          </div>

          {/* Alert messages */}
          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-start space-x-2">
              <UserCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="space-y-1 sm:col-span-2">
              <label htmlFor="reg-name" className="text-xs font-semibold text-gray-700 block">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  id="reg-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Johnathan Doe"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1">
              <label htmlFor="reg-email" className="text-xs font-semibold text-gray-700 block">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="reg-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="johndoe@gmail.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="space-y-1">
              <label htmlFor="reg-phone" className="text-xs font-semibold text-gray-700 block">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Phone className="h-4 w-4" />
                </span>
                <input
                  id="reg-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (555) 123-4567"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Address */}
            <div className="space-y-1 sm:col-span-2">
              <label htmlFor="reg-address" className="text-xs font-semibold text-gray-700 block">Residential Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 pt-3 flex items-start text-gray-400">
                  <MapPin className="h-4 w-4" />
                </span>
                <textarea
                  id="reg-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="123 Green Earth Road, Apt 4C, Indiranagar, Bengaluru"
                  rows={2}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <label htmlFor="reg-password" className="text-xs font-semibold text-gray-700 block">Choose Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="reg-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1">
              <label htmlFor="reg-confirm-password" className="text-xs font-semibold text-gray-700 block">Confirm Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="reg-confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 sm:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Register Account</span>
                <UserCheck className="h-4 w-4" />
              </button>
            </div>

          </form>

          {/* Login Navigation Link */}
          <div className="text-center pt-2 border-t border-gray-100 text-xs text-gray-500">
            Already have an active account?{' '}
            <button
              type="button"
              onClick={() => setCurrentPage('login')}
              className="text-emerald-600 font-bold hover:underline"
            >
              Sign In here
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
