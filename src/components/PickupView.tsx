import React, { useState } from 'react';
import { Truck, Calendar, Clock, MapPin, CheckCircle2, Navigation, AlertCircle } from 'lucide-react';
import { User, PickupRequest } from '../types';
import { getPickups, savePickups } from '../db';

interface PickupViewProps {
  currentUser: User | null;
  setCurrentPage: (page: string) => void;
}

const TIME_SLOTS = [
  '09:00 AM - 12:00 PM (Morning)',
  '12:00 PM - 03:00 PM (Early Afternoon)',
  '03:00 PM - 06:00 PM (Late Afternoon / Evening)'
];

export default function PickupView({ currentUser, setCurrentPage }: PickupViewProps) {
  // Pre-fill fields with user credentials if available
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handlePickupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!currentUser) {
      setErrorMsg('You must sign in to dispatch a pickup request.');
      return;
    }

    if (!fullName || !address || !city || !state || !pincode || !pickupDate) {
      setErrorMsg('Pickup full names, detailed shipping route, slot date, and pin code details are required.');
      return;
    }

    // Pincode validation
    const cleanPin = pincode.replace(/\s+/g, '');
    if (cleanPin.length < 5) {
      setErrorMsg('Please specify a valid postal zip address code (minimum 5 digits).');
      return;
    }

    // Save pickup request to local table
    const pickups = getPickups();
    const newRequest: PickupRequest = {
      id: `pick-${Date.now()}`,
      userId: currentUser.id,
      userEmail: currentUser.email,
      fullName: fullName.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: cleanPin,
      pickupDate,
      timeSlot,
      notes: notes.trim(),
      status: 'pending',
      timestamp: new Date().toISOString()
    };

    const updatedPickups = [newRequest, ...pickups];
    savePickups(updatedPickups);

    setSuccessMsg('Hassle-free Logistics Dispatcher Booked! Our local crew contact will reach out shortly for confirmation.');

    setTimeout(() => {
      setCurrentPage('user-dashboard');
    }, 1500);
  };

  return (
    <div className="py-12 bg-slate-50/50 min-h-[85vh]">
      <div className="max-w-2xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center space-y-2 mb-10">
          <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase font-mono">Sustainable Logistics</span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">Schedule Doorstep Pickup</h1>
          <p className="text-gray-500 max-w-md mx-auto text-sm">
            For bulky monitors, heavy home routers lot, or multiple computers, request our eco truck transport. Sanitized and swift!
          </p>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-sm rounded-xl mb-6 flex items-start space-x-2">
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg ? (
          <div className="bg-white border border-emerald-100 p-8 rounded-2xl shadow-lg text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="h-10 w-10 animate-pulse" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Doorstep Pickup Slotted</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              Successfully booked for <span className="font-semibold text-emerald-600">{pickupDate}</span> during the <span className="font-semibold text-emerald-600">{timeSlot.split(' ')[0]}</span> slot interval.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setCurrentPage('user-dashboard')}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition-all"
              >
                Go to My Dashboard
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm p-6 sm:p-8">
            <form onSubmit={handlePickupSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Full Name */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="pickup-name" className="text-xs font-semibold text-gray-700 block">Contact Full Name</label>
                  <input
                    id="pickup-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Recipient corresponding name"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* Shipping Route Address */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="pickup-address" className="text-xs font-semibold text-gray-700 block font-sans">Detailed Route Address</label>
                  <input
                    id="pickup-address"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Physical flat, block coordinates description"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* City */}
                <div className="space-y-1">
                  <label htmlFor="pickup-city" className="text-xs font-semibold text-gray-700 block">City</label>
                  <input
                    id="pickup-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Bengaluru"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* State & Pincode combo */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="pickup-state" className="text-xs font-semibold text-gray-700 block">State</label>
                    <input
                      id="pickup-state"
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Karnataka"
                      className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="pickup-pin" className="text-xs font-semibold text-gray-700 block">Pincode</label>
                    <input
                      id="pickup-pin"
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="560038"
                      maxLength={8}
                      className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                      required
                    />
                  </div>
                </div>

                {/* Date Selection */}
                <div className="space-y-1">
                  <label htmlFor="pickup-date" className="text-xs font-semibold text-gray-700 block flex items-center space-x-1">
                    <Calendar className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>Preferred Pickup Date</span>
                  </label>
                  <input
                    id="pickup-date"
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]} // cannot book in retro dates
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden cursor-pointer"
                    required
                  />
                </div>

                {/* Time Slot choosing */}
                <div className="space-y-1">
                  <label htmlFor="pickup-slot" className="text-xs font-semibold text-gray-700 block flex items-center space-x-1">
                    <Clock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>Preferred Time Slot</span>
                  </label>
                  <select
                    id="pickup-slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden cursor-pointer"
                  >
                    {TIME_SLOTS.map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                </div>

                {/* Notes Column */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="pickup-notes" className="text-xs font-semibold text-gray-700 block">Dispatch Directions & Logistics Notes</label>
                  <textarea
                    id="pickup-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Bring dolly carts, stairs on left side entrance, ring gate buzzer..."
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  />
                </div>

              </div>

              {/* Booking Submit button */}
              <div className="pt-3 border-t border-gray-100">
                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs shadow-xs hover:shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Truck className="h-4.5 w-4.5" />
                  <span>Secure Request Pickup</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
