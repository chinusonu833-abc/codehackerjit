import React, { useState } from 'react';
import { Users, PackageCheck, ClipboardList, CheckCircle, Trash2, ShieldAlert, BadgeCheck, FileCheck2, XCircle, ArrowUpRight, Search } from 'lucide-react';
import { User, EWasteSubmission, PickupRequest } from '../types';
import { getUsers, saveUsers, getSubmissions, saveSubmissions, getPickups, savePickups, calculatePoints } from '../db';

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

export default function AdminDashboardView() {
  // Load local state tables
  const [users, setUsers] = useState<User[]>(getUsers());
  const [submissions, setSubmissions] = useState<EWasteSubmission[]>(getSubmissions());
  const [pickups, setPickups] = useState<PickupRequest[]>(getPickups());

  const [activeTab, setActiveTab] = useState<'submissions' | 'pickups' | 'users'>('submissions');
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Calculated Metrics cards
  const totalUsersCount = users.length;
  const submissionsCount = submissions.length;
  const pendingPickupsCount = pickups.filter(p => p.status === 'pending').length;
  const completedPickupsCount = pickups.filter(p => p.status === 'completed').length;

  // 2. Submission handling (Approve, Reject)
  const handleSubmissionStatus = (subId: string, status: 'approved' | 'rejected') => {
    const updatedSubs = submissions.map(sub => {
      if (sub.id !== subId) return sub;
      
      // Calculate reward points
      let points = 0;
      if (status === 'approved') {
        points = calculatePoints(sub.deviceType, sub.weight, sub.condition);
      }
      
      const newSub = { ...sub, status, pointsAwarded: points };

      // Update correponding user's point tally
      if (status === 'approved' && points > 0) {
        const updatedUsers = users.map(user => {
          if (user.id === sub.userId) {
            return { ...user, rewardPoints: (user.rewardPoints || 0) + points };
          }
          return user;
        });
        saveUsers(updatedUsers);
        setUsers(updatedUsers); // sync local react state
      }

      return newSub;
    });

    saveSubmissions(updatedSubs);
    setSubmissions(updatedSubs);
  };

  // 3. Pickup state handling (Complete, Cancel)
  const handlePickupStatus = (pickupId: string, status: 'completed' | 'cancelled') => {
    const updatedPickups = pickups.map(p => {
      if (p.id === pickupId) {
        return { ...p, status };
      }
      return p;
    });
    savePickups(updatedPickups);
    setPickups(updatedPickups);
  };

  // Delete User helper (Admin command)
  const handleDeleteUser = (userId: string) => {
    if (confirm('Are you absolutely sure you want to remove this registered account? This action is permanent.')) {
      const updated = users.filter(u => u.id !== userId);
      saveUsers(updated);
      setUsers(updated);
    }
  };

  // Search filtering
  const filteredSubmissions = submissions.filter(sub => 
    sub.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sub.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
    sub.deviceType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPickups = pickups.filter(pick =>
    pick.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pick.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pick.pincode.includes(searchQuery)
  );

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-10 bg-slate-50/50 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase font-mono">Operations Hub</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
            <span>Eco Admin Console</span>
          </h1>
          <p className="text-xs text-gray-500">Review consumer diagnostic checklists, dispatch doorstep logistics truck teams, and credit sustainable shopping points.</p>
        </div>

        {/* Admin Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          
          {/* Card 1: Total Users */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Active Accounts</span>
              <span className="text-xl sm:text-2xl font-bold text-gray-900">{totalUsersCount} Citizens</span>
            </div>
          </div>

          {/* Card 2: E-Waste Materials submissions */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">E-Waste Logged</span>
              <span className="text-xl sm:text-2xl font-bold text-gray-900">{submissionsCount} Items</span>
            </div>
          </div>

          {/* Card 3: Pending pickups */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-xs flex items-center space-x-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
              <PackageCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Pending Pickups</span>
              <span className="text-xl sm:text-2xl font-bold text-indigo-700">{pendingPickupsCount} Routes</span>
            </div>
          </div>

          {/* Card 4: Completed pickups */}
          <div className="bg-white border border-gray-100 p-5 rounded-xl shadow-xs flex items-center space-x-4 col-span-2 lg:col-span-1">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-tight">Logistics Finished</span>
              <span className="text-xl sm:text-2xl font-bold text-gray-900">{completedPickupsCount} Closed</span>
            </div>
          </div>

        </div>

        {/* Tab Controls bar */}
        <div className="bg-white border border-gray-100 rounded-xl shadow-xs overflow-hidden mb-8">
          
          <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-gray-50/50">
            
            {/* Tabs */}
            <div className="flex border border-gray-200 rounded-lg overflow-hidden bg-white text-xs font-semibold">
              <button
                type="button"
                onClick={() => { setActiveTab('submissions'); setSearchQuery(''); }}
                className={`px-4 py-2 cursor-pointer transition-colors ${activeTab === 'submissions' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-slate-50'}`}
              >
                Materials Submissions ({submissions.length})
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('pickups'); setSearchQuery(''); }}
                className={`px-4 py-2 cursor-pointer transition-colors ${activeTab === 'pickups' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-slate-50'}`}
              >
                Pickup Logistic Routes ({pickups.length})
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('users'); setSearchQuery(''); }}
                className={`px-4 py-2 cursor-pointer transition-colors ${activeTab === 'users' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-slate-50'}`}
              >
                Citizens Accounts ({users.length})
              </button>
            </div>

            {/* Quick Filter Search bar */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                className="pl-9 pr-4 py-1.5 bg-white border border-gray-200 rounded-lg text-xs w-full sm:w-56 focus:outline-hidden focus:border-emerald-500"
              />
            </div>

          </div>

          {/* TAB 1: SUBMISSIONS MANAGEMENT */}
          {activeTab === 'submissions' && (
            <div className="overflow-x-auto">
              {filteredSubmissions.length === 0 ? (
                <div className="p-12 text-center text-gray-500 text-xs font-medium">
                  No matching electronic device submissions found in operational files.
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-50 font-mono uppercase text-gray-400 border-b border-gray-100">
                    <tr>
                      <th className="p-4">Owner Ref</th>
                      <th className="p-4">Device specifications</th>
                      <th className="p-4">Working Status</th>
                      <th className="p-4 text-center">Mass (kg)</th>
                      <th className="p-4 text-center">Evaluation Status</th>
                      <th className="p-4 text-right">Moderations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredSubmissions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-slate-50/20 transition-colors">
                        <td className="p-4 grid-rows-2">
                          <span className="font-bold text-gray-900 block">{sub.userName}</span>
                          <span className="text-[10px] text-gray-400 font-mono" title={sub.userEmail}>{sub.userEmail}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-3.5">
                            <SafeDeviceImage src={sub.imageUrl || ''} deviceType={sub.deviceType} />
                            <div>
                              <span className="font-semibold text-slate-800 block">{sub.deviceType}</span>
                              <span className="text-[10px] text-gray-500 font-medium">{sub.brand} — {sub.model}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 capitalize">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold leading-none ${
                            sub.condition === 'working' ? 'bg-emerald-50 text-emerald-800 border border-emerald-150' :
                            sub.condition === 'damaged' ? 'bg-rose-50 text-rose-800 border border-rose-150' :
                            'bg-amber-50 text-amber-800 border border-amber-200'
                          }`}>
                            {sub.condition.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="p-4 text-center font-mono font-medium text-slate-650">{sub.weight} kg</td>
                        <td className="p-4 text-center">
                          {sub.status === 'approved' ? (
                            <div className="space-y-0.5">
                              <span className="inline-flex px-2- py-0.5 bg-emerald-500 text-white rounded-full text-[9px] font-bold uppercase tracking-wider px-2">Approved</span>
                              <span className="block text-[10px] font-bold text-emerald-600">+{sub.pointsAwarded} Pts</span>
                            </div>
                          ) : sub.status === 'rejected' ? (
                            <span className="inline-flex px-2 py-0.5 bg-rose-500 text-white rounded-full text-[9px] font-bold uppercase tracking-wider px-2">Rejected</span>
                          ) : (
                            <span className="inline-flex px-1.5 py-0.5 bg-amber-400 text-slate-950 rounded-full text-[9px] font-semibold uppercase tracking-tight">Awaiting specs</span>
                          )}
                        </td>
                        <td className="p-4 text-right">
                          {sub.status === 'pending' ? (
                            <div className="flex justify-end space-x-1.5">
                              <button
                                type="button"
                                onClick={() => handleSubmissionStatus(sub.id, 'approved')}
                                className="px-2 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase tracking-tighter rounded-md transition-colors cursor-pointer flex items-center space-x-0.5"
                              >
                                <BadgeCheck className="h-3 w-3 shrink-0" />
                                <span>Approve</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSubmissionStatus(sub.id, 'rejected')}
                                className="px-2 py-1.5 bg-rose-50 border border-rose-200 text-rose-600 hover:bg-rose-100 font-bold text-[10px] uppercase tracking-tighter rounded-md transition-colors cursor-pointer flex items-center space-x-0.5"
                              >
                                <XCircle className="h-3 w-3 shrink-0" />
                                <span>Reject</span>
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-gray-400 italic">Moderated</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* TAB 2: PICKUP REQUESTS MANAGEMENT */}
          {activeTab === 'pickups' && (
            <div className="overflow-x-auto">
              {filteredPickups.length === 0 ? (
                <div className="p-12 text-center text-gray-500 text-xs font-medium">
                  No matching pickup requests found in route dispatch registers.
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-50 font-mono uppercase text-gray-400 border-b border-gray-100">
                    <tr>
                      <th className="p-4">Citizen</th>
                      <th className="p-4">Target Date & slot</th>
                      <th className="p-4">Transit Route Address</th>
                      <th className="p-4">Cargo directions</th>
                      <th className="p-4 text-center">Status</th>
                      <th className="p-4 text-right">Moderations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {filteredPickups.map((pick) => (
                      <tr key={pick.id} className="hover:bg-slate-50/20 transition-colors">
                        <td className="p-4">
                          <span className="font-bold text-gray-900 block">{pick.fullName}</span>
                          <span className="text-[10px] text-gray-400 italic">ID: #{pick.id.substring(5, 11)}</span>
                        </td>
                        <td className="p-4">
                          <div className="flex flex-col">
                            <span className="font-bold text-gray-900">{pick.pickupDate}</span>
                            <span className="text-[10px] text-gray-450">{pick.timeSlot}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="block font-medium text-slate-800 leading-tight">{pick.address}</span>
                          <span className="text-[10px] text-gray-500">{pick.city}, {pick.state} ({pick.pincode})</span>
                        </td>
                        <td className="p-4 max-w-[150px] truncate" title={pick.notes || 'None'}>
                          <span className="text-gray-600 text-[11px] leading-relaxed italic">{pick.notes || 'No added directions'}</span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider ${
                            pick.status === 'completed' ? 'bg-emerald-500 text-white' :
                            pick.status === 'cancelled' ? 'bg-gray-400 text-white' :
                            'bg-indigo-600 bg-yellow-400 text-slate-900'
                          }`}>
                            {pick.status}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          {pick.status === 'pending' ? (
                            <div className="flex justify-end space-x-1">
                              <button
                                type="button"
                                onClick={() => handlePickupStatus(pick.id, 'completed')}
                                className="px-2 py-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[10px] uppercase rounded-md cursor-pointer flex items-center space-x-0.5"
                              >
                                <CheckCircle className="h-3 w-3" />
                                <span>Close Out</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handlePickupStatus(pick.id, 'cancelled')}
                                className="px-2 py-1 bg-gray-100 hover:bg-gray-200 border border-gray-250 text-gray-600 font-bold text-[10px] uppercase rounded-md cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <span className="text-[10px] text-gray-400 font-medium italic">Closed</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* TAB 3: REGISTERED CITIZENS */}
          {activeTab === 'users' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="bg-slate-50 font-mono uppercase text-gray-400 border-b border-gray-100">
                  <tr>
                    <th className="p-4">Account name</th>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Contact Phone</th>
                    <th className="p-4">Default Pickup Location</th>
                    <th className="p-4 text-center">Reward Balance</th>
                    <th className="p-4 text-right">Moderations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/20 transition-colors">
                      <td className="p-4 flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <span className="font-bold text-gray-900 block">{user.name}</span>
                          <span className={`inline-flex px-1.5 py-0.2 px-1.5 rounded-full text-[8px] font-bold uppercase tracking-tight ${user.role === 'admin' ? 'bg-indigo-150 text-indigo-800 bg-amber-100' : 'bg-emerald-50 text-emerald-800'}`}>
                            {user.role}
                          </span>
                        </div>
                      </td>
                      <td className="p-4 font-medium text-slate-750">{user.email}</td>
                      <td className="p-4 text-gray-500">{user.phone}</td>
                      <td className="p-4 text-gray-500 max-w-[200px] truncate" title={user.address}>{user.address}</td>
                      <td className="p-4 text-center font-bold font-mono text-emerald-600">{user.rewardPoints} Pts</td>
                      <td className="p-4 text-right">
                        {user.role !== 'admin' ? (
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(user.id)}
                            className="p-1 bg-white hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 border border-slate-200 text-gray-400 rounded-lg transition-colors cursor-pointer"
                            title="Deactivate Citizen Account"
                          >
                            <Trash2 className="h-4 w-4 inline shrink-0" />
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-400 italic">Core Staff</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        </div>

        {/* Info notice block */}
        <div className="bg-emerald-50/40 border border-emerald-150 rounded-xl p-5 text-xs text-emerald-800 flex items-start space-x-3">
          <ShieldAlert className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-semibold text-emerald-950 block">Operational Governance Code</span>
            <p className="leading-relaxed text-[11px]">
              This simulation writes logic directly to your browser's persistent <span className="font-mono">localStorage</span>. Approving materials here immediately credits points and alters user statistics. Open a tab or log back in as standard Citizen (<span className="font-mono font-bold">user@ewaste.org</span>) to see matching status changes instantly!
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
