import React from 'react';
import { ShieldCheck, Recycle, HelpCircle, ArrowRight, Award, Flame, Zap, Package, RefreshCw } from 'lucide-react';
import { User } from '../types';

interface HomeViewProps {
  setCurrentPage: (page: string) => void;
  currentUser: User | null;
}

export default function HomeView({ setCurrentPage, currentUser }: HomeViewProps) {
  const [imgError, setImgError] = React.useState(false);
  
  // Simple action handlers
  const handleSubmitAction = () => {
    if (!currentUser) {
      setCurrentPage('login');
    } else {
      setCurrentPage('submit');
    }
  };

  const handleRegisterAction = () => {
    if (currentUser) {
      setCurrentPage(currentUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
    } else {
      setCurrentPage('register');
    }
  };

  const handleLoginAction = () => {
    if (currentUser) {
      setCurrentPage(currentUser.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
    } else {
      setCurrentPage('login');
    }
  };

  return (
    <div className="bg-slate-50/50">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-emerald-50 py-20 lg:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(#d1fae5_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                ♻️ Dynamic Eco Solution
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-extrabold tracking-tight text-gray-900 leading-tight">
                E-Waste <br />
                <span className="text-emerald-600">Management System</span>
              </h1>
              <p className="text-lg text-gray-600 max-w-xl">
                Recycle your electronic waste responsibly. Track device materials, schedule hassle-free doorstop pickups, earn eco-reward credits, and contribute directly towards a greener Earth.
              </p>
              
              {/* Call to Actions */}
              <div className="flex flex-wrap gap-4 pt-2">
                {!currentUser && (
                  <>
                    <button
                      type="button"
                      onClick={handleRegisterAction}
                      className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-base font-semibold shadow-md transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Get Registered</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleLoginAction}
                      className="px-6 py-3.5 bg-white border border-gray-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-gray-700 hover:text-emerald-700 rounded-xl text-base font-medium transition-all cursor-pointer"
                    >
                      Login Account
                    </button>
                  </>
                )}
                
                <button
                  type="button"
                  onClick={handleSubmitAction}
                  className={`px-6 py-3.5 rounded-xl text-base font-semibold transition-all transform hover:-translate-y-0.5 flex items-center space-x-2 cursor-pointer ${
                    currentUser 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md' 
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200'
                  }`}
                >
                  <span>Submit E-Waste Now</span>
                  <Recycle className="h-4 w-4" />
                </button>
              </div>

              {/* Badges / Brief telemetry metrics (Literal, humble) */}
              <div className="pt-6 border-t border-gray-100 flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1.5">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                  <span className="font-medium">100% Secure Recycling</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <Award className="h-5 w-5 text-emerald-600" />
                  <span className="font-medium">Instant Eco Points</span>
                </div>
              </div>
            </div>

            {/* Right Column Illustration */}
            <div className="lg:col-span-5 relative flex justify-center">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-emerald-100 to-teal-50 blur-lg opacity-80"></div>
              <div className="relative bg-white border border-emerald-100 p-6 rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
                <div className="bg-emerald-500 p-4 rounded-xl text-white mb-6 relative">
                  <div className="absolute top-2 right-2 flex space-x-1">
                    <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-200 rounded-full"></span>
                  </div>
                  <h3 className="font-bold text-lg mb-1">Impact Spotlight</h3>
                  <p className="text-xs text-emerald-50.0 text-opacity-90">Our community is safely diverting harmful materials from regional trash fills.</p>
                </div>
                
                {/* Simulated Progress tracker card */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Materials Diverted Safely</span>
                    <span className="font-mono font-semibold text-emerald-700">12,850 kg</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: '74%' }}></div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-gray-100">
                      <span className="block text-[10px] text-gray-400 font-mono uppercase">Lead safe</span>
                      <span className="font-bold text-gray-800 text-sm">480 kg</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-gray-100">
                      <span className="block text-[10px] text-gray-400 font-mono uppercase">Lithium</span>
                      <span className="font-bold text-gray-800 text-sm">310 kg</span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-lg border border-gray-100">
                      <span className="block text-[10px] text-gray-400 font-mono uppercase">Copper</span>
                      <span className="font-bold text-gray-800 text-sm">1,250 kg</span>
                    </div>
                  </div>
                  
                  <div className="text-[11px] text-gray-400 text-center italic mt-2">
                    Verified electronic components processing
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. About Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-100 bg-slate-950">
                {imgError ? (
                  <div className="w-full h-80 bg-slate-900 flex flex-col items-center justify-center p-6 text-center space-y-4">
                    <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20 text-emerald-400">
                      <Recycle className="w-8 h-8 animate-spin" style={{ animationDuration: '6s' }} />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-sm">Green Energy Refinery Hub</h3>
                      <p className="text-gray-400 text-xs mt-1">Responsible metallurgy & recycling cleanroom active</p>
                    </div>
                    <div className="flex gap-2 text-[10px] font-mono text-emerald-400">
                      <span className="px-2 py-0.5 bg-emerald-950/50 border border-emerald-900 rounded">ISO-9001</span>
                      <span className="px-2 py-0.5 bg-emerald-950/50 border border-emerald-900 rounded">EPA Compliant</span>
                    </div>
                  </div>
                ) : (
                  <img 
                    src="https://images.unsplash.com/photo-1532187863486-abf9d39d66e8?w=600&auto=format&fit=crop&q=80&ixlib=rb-4.0.3" 
                    alt="E-waste recycling center workspace" 
                    className="w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
                    onError={() => setImgError(true)}
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white pointer-events-none">
                  <p className="font-bold text-lg">Safe Recycling Lab</p>
                  <p className="text-xs text-gray-200">ISO certified materials recovery processes</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm font-mono block">Who We Are</span>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Dedicated to Eradicating Hazardous Landfill Waste
              </h2>
              <p className="text-gray-600 leading-relaxed text-base">
                Electronic waste is one of the fastest-growing waste streams in the world. Modern gadgets contain valuable metals but also toxic heavy substances like lead, mercury, and cadmium. If improperly discarded, these elements can poison our water systems and soil ecosystems.
              </p>
              <p className="text-gray-600 leading-relaxed text-base">
                Our E-Waste Management System offers standard citizens a structured, direct, transparent path to safely offload expired gadgets. We break down the devices in authorized cleanrooms, harvest precious reusable raw materials, and responsibly dispose of toxic components.
              </p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="flex space-x-2.5">
                  <div className="text-emerald-500 font-bold text-lg">✓</div>
                  <div>
                    <h4 className="font-semibold text-gray-950 text-sm">Certified Lab Partners</h4>
                    <p className="text-xs text-gray-500">Fully compliant with EPA and WEEE disposal protocols.</p>
                  </div>
                </div>
                <div className="flex space-x-2.5">
                  <div className="text-emerald-500 font-bold text-lg">✓</div>
                  <div>
                    <h4 className="font-semibold text-gray-950 text-sm">Digital Reward Cards</h4>
                    <p className="text-xs text-gray-500">Exchange accrued eco-points for actual retail discount certificates.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="py-20 bg-emerald-50/40 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm font-mono">Our Operational Capabilities</span>
          <h2 className="text-3xl font-bold text-gray-900 tracking-tight sm:text-4xl">Electronic Disposal Services We Provide</h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
            We cover a broad suite of disposal lines, offering convenient tracking and certified processes for every electronics tier.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 text-left">
            
            {/* Service 1 */}
            <div className="bg-white border border-emerald-100 p-6 rounded-2xl shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5">
                <Package className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Item Dropoff Submissions</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Log diagnostic specs of your expired gadgets. Find our closest registered drop-off Eco Hub, drop the items there, and instantly earn sustainable point credits.
              </p>
              <div className="flex space-x-3 mt-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={handleSubmitAction}
                  className="text-emerald-600 hover:text-emerald-850 cursor-pointer flex items-center gap-0.5"
                >
                  Submit specs
                </button>
                <span className="text-gray-300">|</span>
                <button
                  type="button"
                  onClick={() => setCurrentPage('centres')}
                  className="text-emerald-600 hover:text-emerald-850 cursor-pointer flex items-center gap-0.5"
                >
                  Locate India Hubs <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white border border-emerald-100 p-6 rounded-2xl shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Home Pickup Scheduling</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                For bulky items, CRT monitors, or business lots, schedule a certified doorstop pickup request. Our trained logistics crew arrives at requested timeslots with safety gear.
              </p>
              <button
                type="button"
                onClick={() => currentUser ? setCurrentPage('pickup') : setCurrentPage('login')}
                className="mt-4 inline-flex items-center text-emerald-600 font-semibold text-xs hover:text-emerald-700 space-x-1"
              >
                <span>Book home pickup</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

            {/* Service 3 */}
            <div className="bg-white border border-emerald-100 p-6 rounded-2xl shadow-xs hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center mb-5">
                <RefreshCw className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">Refurbish & Lifecycle Loops</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                We repair minor system issues in salvageable notebooks or mobiles. They are donated directly to community institutions or distributed to underprivileged students.
              </p>
              <button
                type="button"
                onClick={() => setCurrentPage('contact')}
                className="mt-4 inline-flex items-center text-emerald-600 font-semibold text-xs hover:text-emerald-700 space-x-1"
              >
                <span>Learn about donations</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-16">
            <span className="text-emerald-600 font-bold uppercase tracking-wider text-sm font-mono">Ecological ROI</span>
            <h2 className="text-3xl font-bold text-gray-900 tracking-tight sm:text-4xl">Why Recycling With Us Matters</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              Discover the strategic health and economic advantages of adopting clean electronic life-cycle management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Benefit 1 */}
            <div className="space-y-3 text-center md:text-left bg-slate-50/50 p-6 rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-2 mx-auto md:mx-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Secure Storage Erase</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Every laptop or phone we accept goes through certified cryptographic magnetic scrubbing or visual shredding to protect user data.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="space-y-3 text-center md:text-left bg-slate-50/50 p-6 rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-2 mx-auto md:mx-0">
                <Award className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Accrued Gift Vouchers</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Turn dead weight into cash value. Acquire discount coupon codes issued in collaboration with local electronic retailers.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="space-y-3 text-center md:text-left bg-slate-50/50 p-6 rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-2 mx-auto md:mx-0">
                <Recycle className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Precious Metal Recovery</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Electronic circuits are rich in gold, silver, and palladium. Recycling saves immense mining energy costs.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="space-y-3 text-center md:text-left bg-slate-50/50 p-6 rounded-xl border border-gray-100">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center mb-2 mx-auto md:mx-0">
                <Flame className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-gray-900 text-base">Zero Toxic Landfill</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                By processing elements inside dedicated chemical chambers, we ensure zero direct ground toxins leakage.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Direct Quick Contact Callout Section */}
      <section className="py-16 bg-slate-900 text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6 relative">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Ready to clear your cabinets safely?</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Our teams are available round the clock to clean industrial sites, assist with office liquidations, or guide customized school education drives.
          </p>
          <div className="flex justify-center space-x-4">
            <button
              type="button"
              onClick={() => setCurrentPage('contact')}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-semibold transition-all cursor-pointer"
            >
              Raise Inquiry Form
            </button>
            <a
              href="mailto:support@ecowaste.org"
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg text-sm font-semibold transition-all"
            >
              Direct Email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
