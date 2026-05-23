import React, { useState } from 'react';
import { Mail, Lock, LogIn, ChevronRight, HelpCircle, Shield, AlertCircle } from 'lucide-react';
import { User } from '../types';
import { getUsers } from '../db';

interface LoginViewProps {
  setCurrentPage: (page: string) => void;
  onLoginSuccess: (user: User) => void;
}

export default function LoginView({ setCurrentPage, onLoginSuccess }: LoginViewProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please supply code emails and corresponding security password.');
      return;
    }

    // Load actual simulated users database
    const users = getUsers();
    const cleanEmail = email.trim().toLowerCase();

    // Matching flow
    const matchedUser = users.find(u => u.email.toLowerCase() === cleanEmail);

    if (!matchedUser) {
      setErrorMsg('No user account corresponds to this email address in database. Try registering!');
      return;
    }

    // Mock match passwords or static passwords
    // For demo purposes and as listed in our DB, password is "admin123" for admin, "user123" for user
    if (cleanEmail === 'admin@ewaste.org' && password !== 'admin123') {
      setErrorMsg('Wrong security password matched for this administrator.');
      return;
    } else if (cleanEmail !== 'admin@ewaste.org' && password.length < 4) {
      setErrorMsg('Passwords must span at least 4 alphanumeric combinations.');
      return;
    }

    // Success login flow
    setSuccessMsg(`Welcome back, ${matchedUser.name}! Logging you into the panel...`);
    
    setTimeout(() => {
      onLoginSuccess(matchedUser);
      if (matchedUser.role === 'admin') {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage('user-dashboard');
      }
    }, 1000);
  };

  // Helper autofills
  const setDemoCreds = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMsg('');
  };

  return (
    <div className="py-20 bg-slate-50 relative min-h-[80vh] flex flex-col justify-center">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(244,244,245,0)_0%,rgba(16,185,129,0.03)_100%)] pointer-events-none"></div>
      
      <div className="max-w-md w-full mx-auto px-4 relative">
        <div className="bg-white border border-emerald-100 p-8 rounded-2xl shadow-xl space-y-6">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold font-sans text-gray-900 tracking-tight">Access My Account</h2>
            <p className="text-xs text-gray-500">Sign in to manage your e-waste submits and request doorstep pickup.</p>
          </div>

          {/* Validation Alerts */}
          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-start space-x-2">
              <Shield className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5 animate-bounce" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Email Field */}
            <div className="space-y-1">
              <label htmlFor="login-email" className="text-xs font-semibold text-gray-700 block">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label htmlFor="login-password" className="text-xs font-semibold text-gray-700">Account Password</label>
                <button
                  type="button"
                  onClick={() => alert(`Demo password hint:\nFor admin@ewaste.org: admin123\nFor user@ewaste.org: user123`)}
                  className="text-[11px] text-emerald-600 hover:underline hover:text-emerald-700 focus:outline-hidden"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  required
                />
              </div>
            </div>

            {/* Remember Me Toggle */}
            <div className="flex items-center">
              <input
                id="remember_me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 text-emerald-600 border-gray-300 rounded-sm focus:ring-emerald-500 cursor-pointer"
              />
              <label htmlFor="remember_me" className="ml-2 text-xs text-gray-500 cursor-pointer select-none">
                Remember this computer
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              <span>Secure Log In</span>
            </button>

          </form>

          {/* Registration Navigation Link */}
          <div className="text-center pt-2 border-t border-gray-100 text-xs text-gray-500">
            Don't have an eco account?{' '}
            <button
              type="button"
              onClick={() => setCurrentPage('register')}
              className="text-emerald-600 font-bold hover:underline"
            >
              Register here
            </button>
          </div>

        </div>

        {/* Sandbox Quick accounts selection */}
        <div className="mt-6 bg-emerald-50/50 border border-emerald-100 p-4 rounded-xl space-y-2.5 text-xs text-emerald-800">
          <div className="flex items-center space-x-1 font-bold text-emerald-950">
            <HelpCircle className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
            <span>Sandbox Direct Autocomplete:</span>
          </div>
          <p className="text-[11px] leading-relaxed text-emerald-700">
            You can test user actions or admin approvals immediately with these pre-populated credentials:
          </p>
          <div className="grid grid-cols-2 gap-2 text-center pt-1">
            <button
              type="button"
              onClick={() => setDemoCreds('user@ewaste.org', 'user123')}
              className="p-1.5 bg-white hover:bg-emerald-100/50 border border-emerald-200/60 rounded-md font-medium text-[11px] truncate cursor-pointer text-emerald-900"
            >
              👤 Standard User
            </button>
            <button
              type="button"
              onClick={() => setDemoCreds('admin@ewaste.org', 'admin123')}
              className="p-1.5 bg-white hover:bg-emerald-100/50 border border-emerald-200/60 rounded-md font-medium text-[11px] truncate cursor-pointer text-emerald-900"
            >
              💼 Eco Admin
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
