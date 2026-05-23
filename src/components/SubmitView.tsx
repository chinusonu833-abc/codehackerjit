import React, { useState } from 'react';
import { Package, Smartphone, Laptop, HardDrive, RefreshCw, Sparkles, Image as ImageIcon, AlertCircle, CheckCircle } from 'lucide-react';
import { User, EWasteSubmission } from '../types';
import { getSubmissions, saveSubmissions, calculatePoints } from '../db';

interface SubmitViewProps {
  currentUser: User | null;
  setCurrentPage: (page: string) => void;
}

const DEVICE_TYPES = [
  'Smartphone',
  'Laptop',
  'CRT Monitor',
  'LCD/LED Monitor',
  'Tablet',
  'Lithium/Pb Battery',
  'Desktop Computer Tower',
  'Printer / Copier',
  'Keyboard / Mouse'
];

export default function SubmitView({ currentUser, setCurrentPage }: SubmitViewProps) {
  const [deviceType, setDeviceType] = useState(DEVICE_TYPES[0]);
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [condition, setCondition] = useState<'working' | 'not_working' | 'damaged'>('not_working');
  const [weight, setWeight] = useState<string>('');
  const [description, setDescription] = useState('');
  const [imageOption, setImageOption] = useState<string>('default'); // default, custom
  const [imageUrl, setImageUrl] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Auto calculate potential points based on user's current edits
  const estimatedPoints = calculatePoints(deviceType, Number(weight) || 1, condition);

  const handleReset = () => {
    setDeviceType(DEVICE_TYPES[0]);
    setBrand('');
    setModel('');
    setCondition('not_working');
    setWeight('');
    setDescription('');
    setImageOption('default');
    setImageUrl('');
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!currentUser) {
      setErrorMsg('You must be logged in to file an e-waste submission.');
      return;
    }

    if (!brand || !model || !weight) {
      setErrorMsg('Brand, Model, and Approximate Weight are required specs.');
      return;
    }

    const numericWeight = Number(weight);
    if (isNaN(numericWeight) || numericWeight <= 0) {
      setErrorMsg('Please specify a positive numeric value for weight.');
      return;
    }

    // Prepare default mockup image based on device types if custom isn't given
    let finalImageUrl = 'https://images.unsplash.com/photo-1550009158-9ebf6d2d116e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'; // generic electronics
    if (imageOption === 'custom' && imageUrl.trim()) {
      finalImageUrl = imageUrl.trim();
    } else {
      const lowerType = deviceType.toLowerCase();
      if (lowerType.includes('phone') || lowerType.includes('mobile')) {
        finalImageUrl = 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
      } else if (lowerType.includes('laptop') || lowerType.includes('computer')) {
        finalImageUrl = 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
      } else if (lowerType.includes('monitor') || lowerType.includes('screen')) {
        finalImageUrl = 'https://images.unsplash.com/photo-1551645121-d1034da75057?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
      } else if (lowerType.includes('tablet') || lowerType.includes('ipad')) {
        finalImageUrl = 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
      }
    }

    // Save to database
    const submissions = getSubmissions();
    const newSubmission: EWasteSubmission = {
      id: `sub-${Date.now()}`,
      userId: currentUser.id,
      userEmail: currentUser.email,
      userName: currentUser.name,
      deviceType,
      brand: brand.trim(),
      model: model.trim(),
      condition,
      weight: numericWeight,
      description: description.trim(),
      imageUrl: finalImageUrl,
      status: 'pending', // admin approves
      pointsAwarded: 0, // awarded upon admin approval
      timestamp: new Date().toISOString()
    };

    const updatedSubmissions = [newSubmission, ...submissions];
    saveSubmissions(updatedSubmissions);

    setSuccessMsg('E-Waste specification submitted successfully! Ready for partner drop-off or pickup booking.');
    
    // Quick reset but lock success screen short-while
    setTimeout(() => {
      setCurrentPage('user-dashboard');
    }, 1500);
  };

  return (
    <div className="py-12 bg-slate-50/50 min-h-[85vh]">
      <div className="max-w-3xl mx-auto px-4">
        
        {/* Intro */}
        <div className="text-center space-y-2 mb-10">
          <span className="text-emerald-600 font-bold tracking-wider text-xs uppercase font-mono">Secured Material Logging</span>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">File E-Waste Submission</h1>
          <p className="text-gray-500 max-w-lg mx-auto text-sm">
            Provide diagnostic detail regarding your discarded hardware elements. Our admins will verify logs and approve point tallies.
          </p>
        </div>

        {/* Dynamic Alerts */}
        {errorMsg && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 text-sm rounded-xl mb-6 flex items-start space-x-2">
            <AlertCircle className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg ? (
          <div className="bg-white border border-emerald-100 p-8 rounded-2xl shadow-lg text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle className="h-10 w-10 animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Specs Logged Successfully</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Your device has been entered with id <span className="font-mono font-bold text-emerald-700">#EWS-NEW</span>. We have scheduled an estimation of <span className="font-semibold text-emerald-600">{estimatedPoints} reward points</span> upon safe arrival at our hub.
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
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Main Fields Column */}
            <form onSubmit={handleSubmit} className="bg-white border border-emerald-100 rounded-2xl shadow-xs p-6 md:col-span-8 space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Device Type */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="device-type" className="text-xs font-semibold text-gray-700 block">Device Type Category</label>
                  <select
                    id="device-type"
                    value={deviceType}
                    onChange={(e) => setDeviceType(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden cursor-pointer"
                  >
                    {DEVICE_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Brand Name */}
                <div className="space-y-1">
                  <label htmlFor="brand-name" className="text-xs font-semibold text-gray-700 block">Brand Name</label>
                  <input
                    id="brand-name"
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Apple, HP, Sony"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* Model Number */}
                <div className="space-y-1">
                  <label htmlFor="model-num" className="text-xs font-semibold text-gray-700 block">Model Name or Number</label>
                  <input
                    id="model-num"
                    type="text"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    placeholder="e.g. Pavilion x360, iPhone X"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* Condition */}
                <div className="space-y-1">
                  <label htmlFor="condition" className="text-xs font-semibold text-gray-700 block">Device Working Condition</label>
                  <select
                    id="condition"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden cursor-pointer"
                  >
                    <option value="working">Perfect Working Condition</option>
                    <option value="not_working">Faulty / Does Not boot</option>
                    <option value="damaged">Cosmetically Damaged / Broken Parts</option>
                  </select>
                </div>

                {/* Approximate Weight */}
                <div className="space-y-1">
                  <label htmlFor="app-weight" className="text-xs font-semibold text-gray-700 block">Est. Weight (kg)</label>
                  <input
                    id="app-weight"
                    type="number"
                    step="0.01"
                    min="0.05"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="e.g. 1.85, 0.20"
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                    required
                  />
                </div>

                {/* Device Description */}
                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="description" className="text-xs font-semibold text-gray-700 block">Condition details & Description</label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide any notable issues, missing wires, screen conditions, storage capacity, packaging notes..."
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                  />
                </div>

                {/* Upload Image Choice */}
                <div className="space-y-2 sm:col-span-2 border-t border-gray-100 pt-3">
                  <span className="text-xs font-semibold text-gray-700 block">Device Reference Image</span>
                  <div className="flex space-x-4 items-center">
                    <label className="flex items-center text-xs text-gray-600 space-x-1 cursor-pointer">
                      <input
                        type="radio"
                        name="img-opt"
                        checked={imageOption === 'default'}
                        onChange={() => setImageOption('default')}
                        className="text-emerald-600 focus:ring-emerald-500 rounded-full h-3.5 w-3.5"
                      />
                      <span>Auto stock image matching category</span>
                    </label>
                    <label className="flex items-center text-xs text-gray-600 space-x-1 cursor-pointer">
                      <input
                        type="radio"
                        name="img-opt"
                        checked={imageOption === 'custom'}
                        onChange={() => setImageOption('custom')}
                        className="text-emerald-600 focus:ring-emerald-500 rounded-full h-3.5 w-3.5"
                      />
                      <span>Provide Custom URL</span>
                    </label>
                  </div>

                  {imageOption === 'custom' && (
                    <div className="relative mt-1">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
                        <ImageIcon className="h-4 w-4" />
                      </span>
                      <input
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://example.com/device-photo.jpg"
                        className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-gray-200 focus:border-emerald-500 focus:bg-white rounded-xl text-sm transition-all focus:outline-hidden"
                      />
                    </div>
                  )}
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-3 border-t border-gray-100">
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Package className="h-4 w-4" />
                  <span>Submit E-Waste Specs</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-600 font-medium text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Reset Form
                </button>
              </div>

            </form>

            {/* Live Point Estimate Panel Column */}
            <div className="md:col-span-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl p-6 space-y-4">
              <h4 className="font-bold text-emerald-950 text-sm flex items-center space-x-1">
                <Sparkles className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>Live points calculator:</span>
              </h4>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Sustainability points are credited based on the item category tier, raw physical mass, and repairable working state.
              </p>

              <div className="p-4 bg-white border border-emerald-200/60 rounded-xl text-center space-y-1 shadow-xs">
                <span className="text-[10px] uppercase font-mono text-gray-400">Projected Credit</span>
                <span className="block font-bold text-3xl text-emerald-600">{estimatedPoints}</span>
                <span className="text-xs font-semibold text-gray-700 block">Eco Points Accumulation</span>
              </div>

              <div className="space-y-2 text-[11px] text-emerald-900 border-t border-emerald-100 pt-3">
                <div className="flex justify-between">
                  <span className="text-emerald-700">Category index multiplier:</span>
                  <span className="font-mono">
                    {deviceType.toLowerCase().includes('laptop') ? 'High (120)' : deviceType.toLowerCase().includes('phone') ? 'Med-High (80)' : 'Std/Bulk (50)'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Mass multiplier:</span>
                  <span className="font-mono">{((Number(weight) || 1) / 5).toFixed(2)}x factor</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-emerald-700">Refurbish capability:</span>
                  <span className="font-mono">{condition === 'working' ? 'High (+1.5x)' : condition === 'damaged' ? 'Low (0.7x)' : 'Std (1.0x)'}</span>
                </div>
              </div>

              <div className="bg-white/80 p-3 rounded-lg text-[10px] text-gray-400 italic leading-relaxed">
                💡 Standard citizens can exchange points on any partner portal for actual offline grocery value certificates or home power bills adjustments!
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
