import React, { useState } from 'react';
import { MapPin, Search, Phone, Mail, Clock, ShieldCheck, CheckCircle2, ChevronRight, Activity, ArrowUpRight, Zap, Filter } from 'lucide-react';

interface RecyclingCentre {
  id: string;
  name: string;
  city: string;
  state: string;
  pincode: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  capacityUtil: number; // percentage
  manager: string;
  multiplier: string;
  acceptedMaterials: string[];
  lat: number; // approximate for visual grid placement
  lng: number; // approximate for visual grid placement
}

const INDIAN_CENTRES: RecyclingCentre[] = [
  {
    id: 'ctr-blr',
    name: 'EcoWaste Karnataka Headquarters',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    address: '100 Sustainability Way, Emerald Tech Park, Indiranagar, Bengaluru, KA',
    phone: '+91 (80) 2345 6789',
    email: 'bangalore.hub@ecowaste.org',
    hours: '09:00 AM - 06:00 PM (IST)',
    capacityUtil: 42,
    manager: 'Dr. Ramesh Kumar',
    multiplier: '1.2x Eco Multiplier',
    acceptedMaterials: ['Laptops', 'Smartphones', 'Lithium Batteries', 'Screens', 'Tablets'],
    lat: 12.9716,
    lng: 77.5946
  },
  {
    id: 'ctr-mum',
    name: 'Mumbai Reclamation & Extraction Facility',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400021',
    address: '45 Nariman Point Boulevard, South Mumbai, MH',
    phone: '+91 (22) 4893 1122',
    email: 'mumbai.reclaim@ecowaste.org',
    hours: '09:00 AM - 07:00 PM (IST)',
    capacityUtil: 78,
    manager: 'Mrs. Priya Sharma',
    multiplier: '1.5x Battery Special',
    acceptedMaterials: ['Smartphones', 'Lithium Batteries', 'Printers', 'Cables'],
    lat: 19.0760,
    lng: 72.8777
  },
  {
    id: 'ctr-del',
    name: 'Delhi NCR Clean Green Refinery',
    city: 'Noida (Delhi NCR)',
    state: 'Uttar Pradesh',
    pincode: '201301',
    address: 'Sector 62, Noida Industrial District, UP (NCR Region)',
    phone: '+91 (120) 500 2345',
    email: 'ncr.green@ecowaste.org',
    hours: '08:30 AM - 05:30 PM (IST)',
    capacityUtil: 60,
    manager: 'Mr. Amit Verma',
    multiplier: '1.3x High Volume',
    acceptedMaterials: ['CRT Monitors', 'LCD/LED Monitors', 'Laptops', 'Desktop Computer Towers'],
    lat: 28.6139,
    lng: 77.2090
  },
  {
    id: 'ctr-hyd',
    name: 'Hyderabad Tech E-Disposal Unit',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500081',
    address: 'Block A, HITEC City Phase II, Madhapur, Hyderabad, TS',
    phone: '+91 (40) 6677 8899',
    email: 'hyderabad.disposal@ecowaste.org',
    hours: '09:00 AM - 06:00 PM (IST)',
    capacityUtil: 31,
    manager: 'Mr. K. V. Rao',
    multiplier: '1.1x Standard',
    acceptedMaterials: ['Laptops', 'Tablets', 'Keyboard / Mouse', 'Lithium Batteries'],
    lat: 17.3850,
    lng: 78.4867
  },
  {
    id: 'ctr-chn',
    name: 'Chennai Silicon Safe Zone',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600119',
    address: '88 Rajiv Gandhi Salai (OMR Road), Sholinganallur, Chennai, TN',
    phone: '+91 (44) 2445 9900',
    email: 'chennai.silicon@ecowaste.org',
    hours: '09:00 AM - 06:00 PM (IST)',
    capacityUtil: 55,
    manager: 'Mrs. Sundari Selvam',
    multiplier: '1.4x Screen Premium',
    acceptedMaterials: ['LCD/LED Monitors', 'Smartphones', 'Tablets', 'Laptops'],
    lat: 13.0827,
    lng: 80.2707
  },
  {
    id: 'ctr-pne',
    name: 'Pune Materials Recovery Area',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '411057',
    address: 'Hinjewadi Biotech Park, Sector 3, Pune, MH',
    phone: '+91 (20) 2556 3121',
    email: 'pune.recovery@ecowaste.org',
    hours: '09:30 AM - 06:30 PM (IST)',
    capacityUtil: 25,
    manager: 'Dr. Sanjay Deshmukh',
    multiplier: '1.2x Refurbish Plus',
    acceptedMaterials: ['Laptops', 'Smartphones', 'Keyboard / Mouse', 'Printers / Copiers'],
    lat: 18.5204,
    lng: 73.8567
  },
  {
    id: 'ctr-ccu',
    name: 'Kolkata E-Waste Transformation Center',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700091',
    address: 'Salt Lake Sector V, Bidhannagar, Kolkata, WB',
    phone: '+91 (33) 8876 5432',
    email: 'kolkata.transform@ecowaste.org',
    hours: '09:00 AM - 05:30 PM (IST)',
    capacityUtil: 48,
    manager: 'Mr. Subhash Bose',
    multiplier: '1.1x Standard',
    acceptedMaterials: ['Smartphones', 'Lithium Batteries', 'CRT Monitors', 'Printers'],
    lat: 22.5726,
    lng: 88.3639
  }
];

interface CentresViewProps {
  setCurrentPage: (page: string) => void;
}

export default function CentresView({ setCurrentPage }: CentresViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState('All');
  const [activeCentreId, setActiveCentreId] = useState<string>(INDIAN_CENTRES[0].id);

  // Filter centres
  const filteredCentres = INDIAN_CENTRES.filter(centre => {
    const matchesSearch = 
      centre.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      centre.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      centre.address.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCity = selectedCity === 'All' || centre.city.includes(selectedCity);
    
    // Check if the custom categories includes selectedMaterial
    const matchesMaterial = selectedMaterial === 'All' || 
      centre.acceptedMaterials.some(mat => mat.toLowerCase().includes(selectedMaterial.toLowerCase()));
      
    return matchesSearch && matchesCity && matchesMaterial;
  });

  const activeCentre = INDIAN_CENTRES.find(c => c.id === activeCentreId) || INDIAN_CENTRES[0];

  // Map coordinates projection helper (simulated beautiful interactive India Map)
  // Let's project lat (8 to 36) and lng (68 to 98) directly into percentage bounds (10% to 90%)
  const getProjectedCoords = (lat: number, lng: number) => {
    const minLng = 68;
    const maxLng = 98;
    const minLat = 8;
    const maxLat = 37;
    
    // x represents longitude (left/right) from 13% to 87%
    const x = ((lng - minLng) / (maxLng - minLng)) * 74 + 13;
    // y represents latitude (top is north, so lat 37 is top: 14%, lat 8 is bottom: 92%)
    const y = 92 - ((lat - minLat) / (maxLat - minLat)) * 78;
    
    return { x, y };
  };

  return (
    <div className="py-12 bg-slate-50/50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center space-y-2 mb-10">
          <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase font-mono px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
            🇮🇳 India Eco-Disposal network
          </span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            E-Waste Recycling Centres
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            Explore authorized material refining, shredding, and collection hubs across Indian tech corridors. Select a centre to view live capacities, approved rates, and drop-off instructions.
          </p>
        </div>

        {/* Filter and Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Search, Filters and Listing (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Search/Filter Bar */}
            <div className="bg-white border border-emerald-100 rounded-2xl shadow-xs p-4 flex flex-col md:flex-row gap-4 items-center">
              
              {/* Search input */}
              <div className="relative w-full md:flex-1">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                  <Search className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  placeholder="Search by city, centre name or address..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl transition-all focus:outline-hidden"
                />
              </div>

              {/* Filters Group */}
              <div className="flex w-full md:w-auto gap-2">
                
                {/* City Filter */}
                <div className="flex-1 md:flex-initial">
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-500"
                  >
                    <option value="All">All Cities</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Noida">Noida (Delhi NCR)</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Pune">Pune</option>
                    <option value="Kolkata">Kolkata</option>
                  </select>
                </div>

                {/* Material Filter */}
                <div className="flex-1 md:flex-initial">
                  <select
                    value={selectedMaterial}
                    onChange={(e) => setSelectedMaterial(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-500"
                  >
                    <option value="All">All Materials</option>
                    <option value="laptop">Laptops</option>
                    <option value="smartphone">Smartphones</option>
                    <option value="battery">Batteries</option>
                    <option value="screen">Screens</option>
                    <option value="monitor">CRT/LCD Monitors</option>
                  </select>
                </div>

              </div>
            </div>

            {/* List of Centres */}
            <div className="space-y-3 max-h-[650px] overflow-y-auto pr-1">
              {filteredCentres.length > 0 ? (
                filteredCentres.map((centre) => {
                  const isActive = activeCentreId === centre.id;
                  return (
                    <div
                      key={centre.id}
                      onClick={() => setActiveCentreId(centre.id)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative ${
                        isActive
                          ? 'bg-emerald-500 text-white border-emerald-600 shadow-md transform translate-x-1'
                          : 'bg-white border-emerald-50 hover:border-emerald-200 hover:bg-emerald-50/20 text-gray-700 shadow-xs'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold mb-1 uppercase tracking-wider ${
                            isActive ? 'bg-emerald-700 text-emerald-50' : 'bg-emerald-50 text-emerald-700'
                          }`}>
                            {centre.city}, {centre.state}
                          </span>
                          <h3 className={`font-bold text-sm leading-tight mb-1 ${isActive ? 'text-white' : 'text-gray-900'}`}>
                            {centre.name}
                          </h3>
                        </div>
                        <span className={`text-xs font-bold shrink-0 ${isActive ? 'text-emerald-100' : 'text-emerald-600'}`}>
                          {centre.multiplier}
                        </span>
                      </div>

                      <p className={`text-xs mt-1.5 line-clamp-1 ${isActive ? 'text-emerald-100' : 'text-gray-500'}`}>
                        {centre.address}
                      </p>

                      <div className="mt-3 pt-3 border-t flex flex-wrap gap-2 items-center justify-between text-[11px]" style={{ borderColor: isActive ? 'rgba(255,255,255,0.15)' : '#f1f5f9' }}>
                        <div className="flex items-center space-x-1.5">
                          <Activity className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                          <span className={isActive ? 'text-emerald-100' : 'text-gray-500'}>
                            Capacity Load: <strong>{centre.capacityUtil}%</strong>
                          </span>
                        </div>
                        <div className="flex items-center space-x-1 font-semibold link text-[11px]">
                          <span>Explore detail view</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-white border border-gray-150 rounded-xl p-8 text-center text-gray-500 text-sm">
                  No active e-waste centers match your filter selections. Please expand your query.
                </div>
              )}
            </div>

          </div>

          {/* RIGHT: Detailed Workspace and Map (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* India Interactive Map Workspace visual */}
            <div className="bg-white border border-emerald-100 p-4 rounded-2xl shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono block">India Eco-Hub Coordinates Map</span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  Active
                </span>
              </div>
              
              <div className="w-full h-[270px] bg-slate-900 rounded-xl overflow-hidden relative border border-slate-800 flex items-center justify-center">
                
                {/* Dark Matrix Grid Layout */}
                <svg className="absolute inset-0 w-full h-full text-emerald-500/10" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="dark-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                      <path d="M 16 0 L 0 0 0 16" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#dark-grid)" />
                  
                  {/* Subtle decorative vector lines representing active data routing */}
                  <path d="M 100,20 Q 150,150 148,270 T 260,340" fill="none" stroke="#10b981" strokeWidth="0.8" strokeDasharray="3,3" opacity="0.3" />
                  <path d="M 40,80 Q 120,130 148,270 T 180,310" fill="none" stroke="#059669" strokeWidth="0.8" strokeDasharray="2,2" opacity="0.2" />
                </svg>

                {/* Simplified visual map background structure representing India outline */}
                <div className="absolute inset-0 pointer-events-none select-none opacity-20">
                  <svg className="w-full h-full text-emerald-500" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Decorative geographic stylized border representing India coast lines very cleanly */}
                    <path d="M 35,10 Q 30,15 35,22 T 35,35 Q 20,40 18,50 T 25,65 Q 31,74 35,88 L 36,92 Q 40,88 44,79 T 53,60 Q 64,55 75,50 Q 82,45 80,41 T 65,30 Q 55,20 45,15 Z" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="0.8" 
                      strokeDasharray="4,2" 
                    />
                    {/* Interconnecting glowing vectors representing transport routes */}
                    <path d="M 35.7,36.6 L 25,62.5" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                    <path d="M 25,62.5 L 27.5,63.8 L 36,78.6" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                    <path d="M 36,78.6 L 43.3,78.3" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                    <path d="M 43.3,78.3 L 38.9,66.7" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                    <path d="M 38.9,66.7 L 63.3,52.8" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                    <path d="M 35.7,36.6 L 63.3,52.8" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="1,2" opacity="0.5" />
                  </svg>
                </div>

                {/* Plot active centers as interactable blips */}
                {INDIAN_CENTRES.map(centre => {
                  const { x, y } = getProjectedCoords(centre.lat, centre.lng);
                  const isActive = centre.id === activeCentreId;
                  return (
                    <button
                      key={centre.id}
                      type="button"
                      onClick={() => setActiveCentreId(centre.id)}
                      className="absolute p-2 -translate-x-1/2 -translate-y-1/2 focus:outline-hidden group cursor-pointer"
                      style={{ left: `${x}%`, top: `${y}%` }}
                      title={`${centre.name} (Click to inspect)`}
                    >
                      {/* Outer pulse rink */}
                      <span className={`absolute inset-0 rounded-full shrink-0 transition-transform ${
                        isActive ? 'scale-150 bg-emerald-500/30 animate-pulse' : 'scale-100 bg-slate-500/20 group-hover:scale-125'
                      }`}></span>
                      {/* Center dot pin */}
                      <div className={`w-3.5 h-3.5 rounded-full border-2 transition-colors relative flex items-center justify-center ${
                        isActive ? 'bg-emerald-500 border-white shadow-md' : 'bg-slate-700 border-slate-400 group-hover:bg-emerald-400'
                      }`}>
                        <div className={`w-1 h-1 rounded-full ${isActive ? 'bg-white' : 'bg-slate-300'}`}></div>
                      </div>

                      {/* Tooltip text showing City label */}
                      <span className="absolute left-1/2 -translate-x-1/2 top-4 whitespace-nowrap bg-slate-950 text-white border border-slate-800 text-[8px] font-mono px-1 py-0.5 rounded-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                        {centre.city}
                      </span>
                    </button>
                  );
                })}

                {/* Calibration panel */}
                <div className="absolute bottom-2 left-2 bg-slate-950/80 backdrop-blur-xs text-[8px] px-1.5 py-0.5 rounded-xs border border-slate-800 font-mono text-emerald-400 shadow-xs">
                  Active Coordinates Tracking
                </div>

                {/* Selected point summary inside Map */}
                <div className="absolute top-2 right-2 bg-slate-950/90 text-[9px] px-2 py-1 rounded border border-emerald-800/50 font-mono text-white max-w-[150px] space-y-0.5 shadow-xs">
                  <p className="text-emerald-400 font-bold truncate">{activeCentre.city}</p>
                  <p className="text-gray-400 truncate">HQ: {activeCentre.manager}</p>
                </div>
              </div>

              <div className="text-[10px] text-gray-500 flex justify-between">
                <span>Select any map blip to update details.</span>
                <span>Active Channels: 7/7</span>
              </div>
            </div>

            {/* Selected Hub detailed workspace controls */}
            <div className="bg-white border border-emerald-100 rounded-2xl shadow-xs p-6 space-y-5 text-left">
              
              {/* Header block with Active metrics */}
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-1.5 mb-1">
                    <span className="text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded px-1.5 py-0.5 uppercase">
                      {activeCentre.multiplier}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">ID: {activeCentre.id}</span>
                  </div>
                  <h3 className="font-extrabold text-gray-900 text-lg leading-tight">
                    {activeCentre.name}
                  </h3>
                </div>
              </div>

              {/* Status meter */}
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-100 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-gray-500 font-medium">Real-time processing load utilization:</span>
                  <span className={`font-mono font-bold ${
                    activeCentre.capacityUtil < 40 ? 'text-emerald-600' : activeCentre.capacityUtil < 70 ? 'text-amber-600' : 'text-rose-600'
                  }`}>
                    {activeCentre.capacityUtil}% Load
                  </span>
                </div>
                
                {/* Visual bar */}
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      activeCentre.capacityUtil < 40 ? 'bg-emerald-500' : activeCentre.capacityUtil < 70 ? 'bg-amber-500' : 'bg-rose-500'
                    }`} 
                    style={{ width: `${activeCentre.capacityUtil}%` }}
                  ></div>
                </div>

                <div className="flex justify-between text-[10px] text-gray-400">
                  <span>Fast Turnaround</span>
                  <span>Moderate Load</span>
                  <span>High capacity</span>
                </div>
              </div>

              {/* Precise details */}
              <div className="space-y-3.5 text-xs text-gray-700">
                
                {/* Physical address path */}
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-gray-900">Registered Address</span>
                    <span className="text-gray-600 leading-relaxed font-mono text-[11px]">
                      {activeCentre.address} (PIN {activeCentre.pincode})
                    </span>
                  </div>
                </div>

                {/* Operating hours */}
                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-gray-900">Facility Hours</span>
                    <span className="text-gray-600 font-mono text-[11px]">{activeCentre.hours}</span>
                  </div>
                </div>

                {/* Hotlines */}
                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-gray-900">Inbound Hotlines</span>
                    <span className="text-gray-600 font-mono text-[11px]">{activeCentre.phone}</span>
                  </div>
                </div>

                {/* Emails */}
                <div className="flex items-start space-x-3">
                  <Mail className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-gray-900">Admin Dispatch</span>
                    <span className="text-gray-600 font-mono text-[11px]">{activeCentre.email}</span>
                  </div>
                </div>

                {/* Supervisor of refinery */}
                <div className="flex items-start space-x-3 pt-1 border-t border-gray-100">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-gray-900">Site Supervisor</span>
                    <span className="text-gray-600">{activeCentre.manager} (Director of Metallurgy)</span>
                  </div>
                </div>

              </div>

              {/* Accepted materials on-site list */}
              <div className="pt-4 border-t border-gray-100 text-xs">
                <span className="block font-bold text-gray-900 mb-2">Accepted Electronics at this site</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeCentre.acceptedMaterials.map((mat) => (
                    <span key={mat} className="inline-flex items-center space-x-1 px-2.5 py-1 bg-emerald-50 text-emerald-800 rounded-lg text-[10px] font-medium border border-emerald-100">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0"></span>
                      <span>{mat}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA Action Booking redirection */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentPage('submit')}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs hover:shadow-md transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>File specs for this center</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
