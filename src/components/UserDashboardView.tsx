import React, { useState } from 'react';
import { Award, Package, Clock, Truck, User as UserIcon, Calendar, ArrowUpRight, Search, FileX } from 'lucide-react';
import { User, EWasteSubmission, PickupRequest } from '../types';
import { getSubmissions, getPickups, savePickups } from '../db';

interface UserDashboardViewProps {
  currentUser: User | null;
  setCurrentPage: (page: string) => void;
}

function SafeDeviceImage({ src, deviceType }: { src: string; deviceType: string }) {
  const [error, setError] = useState(false);
  if (error || !src) {
    return (
      <div className="w-10 h-10 bg-emerald-50 border border-emerald-100 rounded-lg flex items-center justify-center text-emerald-700 font-extrabold font-mono text-[10px] shrink-0">
        {deviceType.substring(0, 2).toUpperCase()}
      </div>
    );
  }
  return (
    <img
      src={src} 
      alt={deviceType} 
      className="w-10 h-10 object-cover rounded-lg border border-gray-100 shrink-0" 
      onError={() => setError(true)}
      referrerPolicy="no-referrer"
    />
  );
}

export default function UserDashboardView({ currentUser, setCurrentPage }: UserDashboardViewProps) {
  // Load submissions and pickups for this specific user
  const allSubmissions = getSubmissions();
  const allPickups = getPickups();

  // Filter based on active logged-in user session
  const userSubmissions = currentUser 
    ? allSubmissions.filter(s => s.userId === currentUser.id) 
    : [];
    
  const userPickups = currentUser 
    ? allPickups.filter(p => p.userId === currentUser.id) 
    : [];

  const [pickupList, setPickupList] = useState<PickupRequest[]>(userPickups);

  // States
  const totalSubmissions = userSubmissions.length;
  const totalPickups = pickupList.length;
  const rewardPoints = currentUser?.rewardPoints || 0;
  
  // Quick status description based on recent entries
  const latestSubmission = userSubmissions[0];
  const activeStatus = latestSubmission 
    ? latestSubmission.status === 'pending' ? 'Needs Dropoff / Verification' : 'Verified & Credited' 
    : 'No active listings';

  // Handle cancellation helper
  const cancelPickup = (pickupId: string) => {
    if (confirm('Are you sure you would like to cancel this booked logistics pickup request?')) {
      const allGlobalPickups = getPickups();
      const updatedGlobal = allGlobalPickups.map(p => {
        if (p.id === pickupId) return { ...p, status: 'cancelled' as const };
        return p;
      });
      savePickups(updatedGlobal);
      // Update local state
      setPickupList(updatedGlobal.filter(p => p.userId === (currentUser?.id || '')));
    }
  };

  return (
    <div className="py-10 bg-slate-50/50 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Block */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Eco Portal</h1>
            <p className="text-xs text-gray-500">Track your electronic waste recycling progress, check accrued vouchers, or request transit.</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage('submit')}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors cursor-pointer"
            >
              ♻️ Log New E-Waste
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage('pickup')}
              className="px-4 py-2 bg-white hover:bg-slate-50 border border-gray-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              🚚 Request Eco Truck
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Card 1: Total Submissions */}
          <div className="bg-white border border-emerald-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <Package className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Submissions</span>
              <span className="text-xl sm:text-2xl font-bold text-gray-900">{totalSubmissions} Items</span>
            </div>
          </div>

          {/* Card 2: Pickup Requests */}
          <div className="bg-white border border-emerald-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <Truck className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Eco Transits</span>
              <span className="text-xl sm:text-2xl font-bold text-gray-900">{totalPickups} Booked</span>
            </div>
          </div>

          {/* Card 3: Reward points */}
          <div className="bg-white border border-emerald-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Points Accrued</span>
              <span className="text-xl sm:text-2xl font-bold text-emerald-600">{rewardPoints} Pts</span>
            </div>
          </div>

          {/* Card 4: Current user Status */}
          <div className="bg-white border border-emerald-100 p-5 rounded-xl shadow-xs flex items-center space-x-4 col-span-2 lg:col-span-1">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Current Status</span>
              <span className="text-xs font-bold text-gray-800 tracking-tight line-clamp-1">{activeStatus}</span>
            </div>
          </div>

        </div>

        {/* Tables & Side Profiler Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Submissions & Pickups list Table */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. Submissions Log Block */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Package className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Recent E-Waste Material Logs</span>
                </h3>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Interactive Log database</span>
              </div>

              {userSubmissions.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <FileX className="h-10 w-10 text-gray-300 mx-auto" />
                  <p className="text-sm text-gray-500 font-medium">No recorded e-waste submissions found.</p>
                  <button
                    type="button"
                    onClick={() => setCurrentPage('submit')}
                    className="text-xs text-emerald-600 font-bold hover:underline"
                  >
                    File your first item spec →
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 uppercase font-mono tracking-tight text-gray-400 border-b border-gray-100">
                      <tr>
                        <th className="p-4">Item details</th>
                        <th className="p-4">Condition state</th>
                        <th className="p-4 text-center">Weight</th>
                        <th className="p-4 text-center">Reward Status</th>
                        <th className="p-4 text-right">Filed on</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {userSubmissions.map((sub) => (
                        <tr key={sub.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4">
                            <div className="flex items-center space-x-3">
                              <SafeDeviceImage src={sub.imageUrl || ''} deviceType={sub.deviceType} />
                              <div>
                                <span className="font-bold text-gray-900 block">{sub.deviceType}</span>
                                <span className="text-[11px] text-gray-500">{sub.brand} {sub.model}</span>
                              </div>
                            </div>
                          </td>
                          <td className="p-4 capitalize">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium leading-none ${
                              sub.condition === 'working' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                              sub.condition === 'damaged' ? 'bg-rose-50 text-rose-800 border border-rose-150' :
                              'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}>
                              {sub.condition.replace('_', ' ')}
                            </span>
                          </td>
                          <td className="p-4 text-center font-mono font-medium text-gray-600">{sub.weight} kg</td>
                          <td className="p-4 text-center">
                            {sub.status === 'approved' ? (
                              <div className="space-y-0.5">
                                <span className="inline-flex px-2 py-0.5 bg-emerald-500 text-white rounded-full text-[9px] font-semibold uppercase tracking-wider">Approved</span>
                                <span className="block text-[10px] font-bold text-emerald-600">+{sub.pointsAwarded} Pts</span>
                              </div>
                            ) : sub.status === 'rejected' ? (
                              <span className="inline-flex px-2 py-0.5 bg-rose-500 text-white rounded-full text-[9px] font-semibold uppercase tracking-wider">Rejected</span>
                            ) : (
                              <span className="inline-flex px-2 py-0.5 bg-yellow-400 text-slate-900 rounded-full text-[9px] font-semibold uppercase tracking-wider">Awaiting Hub</span>
                            )}
                          </td>
                          <td className="p-4 text-right text-gray-400">
                            {new Date(sub.timestamp).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* 2. Pickup Requests Status Block */}
            <div className="bg-white border border-gray-100 rounded-xl shadow-xs overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Truck className="h-4.5 w-4.5 text-emerald-600" />
                  <span>Doorstep Eco-Transits Log</span>
                </h3>
                <span className="text-[10px] font-mono text-gray-400 uppercase">Live cargo checklists</span>
              </div>

              {pickupList.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <Truck className="h-10 w-10 text-gray-300 mx-auto" />
                  <p className="text-sm text-gray-500 font-medium">No recorded transit logistics found.</p>
                  <button
                    type="button"
                    onClick={() => setCurrentPage('pickup')}
                    className="text-xs text-emerald-600 font-bold hover:underline"
                  >
                    Book an Eco-pickup transport →
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-50 uppercase font-mono tracking-tight text-gray-400 border-b border-gray-100">
                      <tr>
                        <th className="p-4">Contact Info</th>
                        <th className="p-4">Pickup Target slot</th>
                        <th className="p-4">Address Route</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {pickupList.map((pick) => (
                        <tr key={pick.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-4">
                            <span className="font-bold text-gray-900 block">{pick.fullName}</span>
                            <span className="text-[10px] text-gray-400 italic">ID: #{pick.id.substring(5, 11)}</span>
                          </td>
                          <td className="p-4">
                            <div className="flex flex-col">
                              <span className="font-semibold text-slate-800 flex items-center space-x-1">
                                <Calendar className="h-3 w-3 text-emerald-600 shrink-0 inline mr-0.5" />
                                <span>{pick.pickupDate}</span>
                              </span>
                              <span className="text-[10px] text-gray-400">{pick.timeSlot.split(' ')[0]}</span>
                            </div>
                          </td>
                          <td className="p-4 max-w-[150px] truncate" title={pick.address}>
                            <span className="block text-gray-650 font-medium">{pick.address}</span>
                            <span className="text-[10px] text-gray-450">{pick.city}, {pick.state} ({pick.pincode})</span>
                          </td>
                          <td className="p-4 text-center">
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider ${
                              pick.status === 'completed' ? 'bg-emerald-500 text-white' :
                              pick.status === 'cancelled' ? 'bg-gray-400 text-white' :
                              'bg-indigo-550 bg-emerald-100 text-emerald-800'
                            }`}>
                              {pick.status}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            {pick.status === 'pending' ? (
                              <button
                                type="button"
                                onClick={() => cancelPickup(pick.id)}
                                className="px-2 py-1 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-gray-500 hover:text-rose-600 rounded-sm text-[10px] uppercase font-bold transition-all cursor-pointer"
                              >
                                Cancel
                              </button>
                            ) : (
                              <span className="text-[10px] text-gray-400 font-medium italic">Archived</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

          </div>

          {/* User Profile Column */}
          <div className="lg:col-span-4 bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-6">
            
            {/* Header */}
            <div className="flex items-center space-x-3.5 pb-4 border-b border-gray-150">
              <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-lg">
                {currentUser?.name.charAt(0) || 'U'}
              </div>
              <div>
                <h3 className="font-bold text-gray-950 text-base">{currentUser?.name}</h3>
                <span className="text-[11px] px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-150 rounded-full font-semibold uppercase font-mono tracking-tight">Eco Citizen</span>
              </div>
            </div>

            {/* Profile Fields List */}
            <div className="space-y-4 text-xs">
              <div>
                <span className="block text-[10px] text-gray-400 uppercase tracking-tight font-mono">Registered Email Address</span>
                <span className="font-medium text-slate-800">{currentUser?.email}</span>
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase tracking-tight font-mono">Mobile Contact Line</span>
                <span className="font-medium text-slate-800">{currentUser?.phone}</span>
              </div>
              <div>
                <span className="block text-[10px] text-gray-400 uppercase tracking-tight font-mono">Shipping Route Address Coordinates</span>
                <span className="font-medium text-slate-800 leading-relaxed">{currentUser?.address}</span>
              </div>
            </div>

            {/* Info Helper Box */}
            <div className="border border-emerald-50 p-4 rounded-lg bg-emerald-50/20 text-[11px] text-emerald-800 leading-relaxed">
              💡 <span className="font-semibold text-emerald-950">Voucher redemption rule:</span> Every <span className="font-bold">100 Eco Points</span> converts to <span className="font-semibold">$10 Grocery Discount Voucher</span>. Simply log a drop-off or hand over items during eco truck transits to receive physical voucher points validation receipts!
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
