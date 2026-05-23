import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import LoginView from './components/LoginView';
import RegisterView from './components/RegisterView';
import SubmitView from './components/SubmitView';
import PickupView from './components/PickupView';
import UserDashboardView from './components/UserDashboardView';
import AdminDashboardView from './components/AdminDashboardView';
import ContactView from './components/ContactView';
import CentresView from './components/CentresView';
import { User } from './types';
import { initDB } from './db';

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Initialize DB tables instantly
  useEffect(() => {
    initDB();

    // Check if user session stays preserved on reload
    const preserved = localStorage.getItem('ewaste_current_user');
    if (preserved) {
      try {
        setCurrentUser(JSON.parse(preserved));
      } catch (err) {
        localStorage.removeItem('ewaste_current_user');
      }
    }
  }, []);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem('ewaste_current_user', JSON.stringify(user));
  };

  const handleLogout = () => {
    if (confirm('Are you sure you would like to sign out of your session?')) {
      setCurrentUser(null);
      localStorage.removeItem('ewaste_current_user');
      setCurrentPage('home');
    }
  };

  // Switch content matching view tabs
  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomeView setCurrentPage={setCurrentPage} currentUser={currentUser} />;
      case 'login':
        return <LoginView setCurrentPage={setCurrentPage} onLoginSuccess={handleLogin} />;
      case 'register':
        return <RegisterView setCurrentPage={setCurrentPage} onRegisterSuccess={handleLogin} />;
      case 'submit':
        return <SubmitView currentUser={currentUser} setCurrentPage={setCurrentPage} />;
      case 'pickup':
        return <PickupView currentUser={currentUser} setCurrentPage={setCurrentPage} />;
      case 'user-dashboard':
        return <UserDashboardView currentUser={currentUser} setCurrentPage={setCurrentPage} />;
      case 'admin-dashboard':
        return <AdminDashboardView />;
      case 'contact':
        return <ContactView />;
      case 'centres':
        return <CentresView setCurrentPage={setCurrentPage} />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} currentUser={currentUser} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans antialiased">
      
      {/* Dynamic navbar */}
      <Navbar 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Primary views section */}
      <main className="flex-grow">
        {renderPageContent()}
      </main>

      {/* Global footer */}
      <Footer setCurrentPage={setCurrentPage} />

    </div>
  );
}
