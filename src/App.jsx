import React, { useState, useMemo } from 'react';
import { Shield, TrendingDown, Info, ChevronDown, ChevronRight, Activity, Zap, Wind, Droplet, AlertTriangle, CheckCircle, Car } from 'lucide-react';

const mockData = {
  carDetails: {
    model: "Renault Triber",
    year: "2021",
    mileage: "45,000 km",
  },
  baseValue: 4.90,
  deductions: {
    odometer: { label: "Odometer above segment average", amount: -0.68, exp: "Cars in this segment average 30,000 km for this age. Higher wear expected." },
    regional: { label: "Regional demand adjustment", amount: -0.30, exp: "Current local market shows 12% lower demand for 7-seaters this month." },
  },
  conditions: {
    'Excellent': { amount: -0.15, exp: "Minor scuffs, no denting. Better than 85% of vehicles." },
    'Good': { amount: -0.45, exp: "Standard wear and tear, 2 panels need repainting." },
    'Fair': { amount: -0.85, exp: "Based on 3 inspection photos flagged for panel wear on rear-left door." },
  },
  warranties: [
    { id: 'engine', label: "Engine & Suspension", status: "12 months", color: "text-emerald-600 bg-emerald-50 border-emerald-200", icon: Activity, exp: "Covers engine block, cylinder head, and primary suspension components." },
    { id: 'electrical', label: "Electricals (EPS, central locking)", status: "1 month", color: "text-amber-600 bg-amber-50 border-amber-200", icon: Zap, exp: "Covers electronic power steering and central locking mechanisms." },
    { id: 'ac', label: "Power windows, AC", status: "1 month", color: "text-amber-600 bg-amber-50 border-amber-200", icon: Wind, exp: "Covers compressor, condenser, and window motors." },
    { id: 'cosmetic', label: "Cosmetic, upholstery", status: "Not covered", color: "text-red-600 bg-red-50 border-red-200", icon: Droplet, exp: "Wear and tear on seats, dashboard, and exterior paint are excluded." },
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState('valuation'); // valuation | warranty
  const [valuationState, setValuationState] = useState('before'); // before | after
  const [warrantyState, setWarrantyState] = useState('before'); // before | after

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Mobile Device Container */}
      <div className="w-full max-w-sm bg-[#F7F8FA] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col h-[800px] border-[6px] border-gray-900 relative">
        
        {/* Header */}
        <header className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full border-[3px] border-carsBlue border-r-transparent rotate-45"></div>
            <span className="font-bold text-xl tracking-tight text-carsDark">CARS24</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-carsDark">
            <Shield size={16} />
          </div>
        </header>

        {/* Tab Navigation */}
        <div className="flex px-4 pt-4 pb-2 gap-2 shrink-0 bg-white shadow-sm z-10">
          <button 
            onClick={() => setActiveTab('valuation')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'valuation' ? 'bg-carsBlue text-white' : 'bg-gray-100 text-carsDark hover:bg-gray-200'}`}
          >
            Valuation
          </button>
          <button 
            onClick={() => setActiveTab('warranty')}
            className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-colors ${activeTab === 'warranty' ? 'bg-carsBlue text-white' : 'bg-gray-100 text-carsDark hover:bg-gray-200'}`}
          >
            Warranty
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative">
          <div className={`absolute w-full transition-transform duration-300 ease-in-out ${activeTab === 'valuation' ? 'translate-x-0' : '-translate-x-full'}`}>
            <ValuationTab state={valuationState} setState={setValuationState} />
          </div>
          <div className={`absolute w-full transition-transform duration-300 ease-in-out ${activeTab === 'warranty' ? 'translate-x-0' : 'translate-x-full'}`}>
            <WarrantyTab state={warrantyState} setState={setWarrantyState} />
          </div>
        </div>

      </div>
    </div>
  );
}

function ValuationTab({ state, setState }) {
  const [condition, setCondition] = useState('Fair');
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const finalOffer = useMemo(() => {
    return (mockData.baseValue + mockData.deductions.odometer.amount + mockData.deductions.regional.amount + mockData.conditions[condition].amount).toFixed(2);
  }, [condition]);

  return (
    <div className="p-4 flex flex-col gap-4">
      {/* State Toggle */}
      <div className="flex bg-gray-200 p-1 rounded-xl">
        <button onClick={() => setState('before')} className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${state === 'before' ? 'bg-white shadow-sm text-carsDark' : 'text-gray-500'}`}>Legacy View</button>
        <button onClick={() => setState('after')} className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${state === 'after' ? 'bg-white shadow-sm text-carsBlue' : 'text-gray-500'}`}>Trust Layer</button>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="font-bold text-lg text-carsDark">{mockData.carDetails.model}</h2>
            <p className="text-gray-500 text-sm">{mockData.carDetails.year} • {mockData.carDetails.mileage}</p>
          </div>
          <div className="bg-blue-50 p-2 rounded-xl text-carsBlue">
            <Car size={24} />
          </div>
        </div>

        {state === 'before' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center py-6 border-y border-gray-100 border-dashed">
              <p className="text-sm text-gray-500 mb-1">Final Offer</p>
              <h1 className="text-4xl font-extrabold text-red-600/90 tracking-tight">₹3.07L</h1>
            </div>
            
            <div className="mt-6 space-y-4">
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
                <p className="text-xs font-medium text-carsDark flex items-center gap-2">
                  <TrendingDown size={14} className="text-red-500" />
                  Similar listings on this platform: ₹4.36L – ₹5.96L
                </p>
              </div>
              <p className="text-xs text-gray-400 italic text-center px-4">
                Agent explanation: "depends on the market"
              </p>
            </div>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-end mb-6">
              <div>
                <p className="text-xs text-gray-500 mb-1">Final Offer</p>
                <h1 className="text-3xl font-extrabold text-carsDark tracking-tight">₹{finalOffer}L</h1>
              </div>
              <p className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-md">Transparent Pricing</p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-medium text-carsDark pb-2 border-b border-gray-100">
                <span>Base value (from listing data)</span>
                <span>₹{mockData.baseValue.toFixed(2)}L</span>
              </div>

              {/* Deductions */}
              <div className="space-y-2">
                <DeductionItem 
                  id="cond"
                  label={`Condition: ${condition}`}
                  amount={mockData.conditions[condition].amount}
                  exp={mockData.conditions[condition].exp}
                  expanded={expanded['cond']}
                  toggle={() => toggleExpand('cond')}
                />
                <DeductionItem 
                  id="odo"
                  label={mockData.deductions.odometer.label}
                  amount={mockData.deductions.odometer.amount}
                  exp={mockData.deductions.odometer.exp}
                  expanded={expanded['odo']}
                  toggle={() => toggleExpand('odo')}
                />
                <DeductionItem 
                  id="reg"
                  label={mockData.deductions.regional.label}
                  amount={mockData.deductions.regional.amount}
                  exp={mockData.deductions.regional.exp}
                  expanded={expanded['reg']}
                  toggle={() => toggleExpand('reg')}
                />
              </div>

              <div className="flex justify-between items-center text-sm font-bold text-carsDark pt-3 border-t border-gray-200">
                <span>Total Offer</span>
                <span>₹{finalOffer}L</span>
              </div>
            </div>

            {/* Condition Simulator */}
            <div className="mt-6 pt-5 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider flex items-center gap-1">
                <Activity size={12} /> Simulate condition rating
              </p>
              <div className="flex gap-2">
                {['Excellent', 'Good', 'Fair'].map(c => (
                  <button
                    key={c}
                    onClick={() => setCondition(c)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                      condition === c 
                        ? 'bg-carsBlue text-white border-carsBlue shadow-md shadow-blue-200' 
                        : 'bg-white text-carsDark border-gray-200 hover:border-carsBlue/30'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function DeductionItem({ id, label, amount, exp, expanded, toggle }) {
  return (
    <div className="bg-red-50/50 rounded-lg border border-red-100 overflow-hidden transition-all">
      <button 
        onClick={toggle}
        className="w-full flex justify-between items-center p-3 text-sm text-carsDark hover:bg-red-50 transition-colors"
      >
        <span className="flex items-center gap-2">
          {expanded ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
          {label}
        </span>
        <span className="text-red-600 font-medium">{amount < 0 ? '−' : ''}₹{Math.abs(amount).toFixed(2)}L</span>
      </button>
      {expanded && (
        <div className="px-3 pb-3 text-xs text-gray-500 animate-in fade-in slide-in-from-top-2 flex items-start gap-2">
          <Info size={12} className="shrink-0 mt-0.5 text-gray-400" />
          <p>{exp}</p>
        </div>
      )}
    </div>
  );
}

function WarrantyTab({ state, setState }) {
  const [claimState, setClaimState] = useState('idle'); // idle | error | success
  const [selectedComp, setSelectedComp] = useState('');
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (id) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleClaimBefore = () => {
    setClaimState('error');
  };

  const handleClaimAfter = () => {
    if (!selectedComp) return;
    if (selectedComp === 'engine') {
      setClaimState('success');
    } else {
      setClaimState('error');
    }
  };

  const selectedCompData = mockData.warranties.find(w => w.id === selectedComp);

  return (
    <div className="p-4 flex flex-col gap-4">
      {/* State Toggle */}
      <div className="flex bg-gray-200 p-1 rounded-xl mb-2">
        <button onClick={() => { setState('before'); setClaimState('idle'); }} className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${state === 'before' ? 'bg-white shadow-sm text-carsDark' : 'text-gray-500'}`}>Legacy View</button>
        <button onClick={() => { setState('after'); setClaimState('idle'); setSelectedComp(''); }} className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${state === 'after' ? 'bg-white shadow-sm text-carsBlue' : 'text-gray-500'}`}>Trust Layer</button>
      </div>

      {state === 'before' ? (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
          <div className="bg-carsBlue text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
            <Shield className="mb-4 text-white/80" size={32} />
            <h2 className="text-2xl font-bold mb-1">12-Month Warranty</h2>
            <p className="text-blue-100 text-sm">Comprehensive protection included.</p>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
            <h3 className="font-semibold text-carsDark mb-4">Need repairs?</h3>
            <button 
              onClick={handleClaimBefore}
              className="w-full bg-carsDark text-white font-semibold py-3 rounded-xl hover:bg-gray-800 transition-colors"
            >
              File a claim
            </button>

            {claimState === 'error' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-left animate-in slide-in-from-top-2">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-semibold text-red-800 text-sm">Claim Denied</h4>
                    <p className="text-red-600 text-xs mt-1">This component isn't covered under your warranty terms.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
              <Shield className="text-carsBlue" size={24} />
              <div>
                <h2 className="font-bold text-lg text-carsDark">Coverage Details</h2>
                <p className="text-xs text-gray-500">Transparent component-level terms</p>
              </div>
            </div>

            <div className="space-y-3">
              {mockData.warranties.map(w => (
                <div key={w.id} className="border border-gray-100 rounded-xl overflow-hidden transition-all hover:border-gray-200">
                  <button 
                    onClick={() => toggleExpand(w.id)}
                    className="w-full flex items-center justify-between p-3 bg-gray-50/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-1.5 rounded-lg shadow-sm border border-gray-100 text-carsDark">
                        <w.icon size={16} />
                      </div>
                      <span className="text-sm font-medium text-carsDark text-left">{w.label}</span>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${w.color}`}>
                      {w.status}
                    </span>
                  </button>
                  {expanded[w.id] && (
                    <div className="px-4 py-3 bg-white text-xs text-gray-500 border-t border-gray-100 animate-in fade-in slide-in-from-top-1 flex items-start gap-2">
                      <Info size={14} className="shrink-0 mt-0.5 text-carsBlue" />
                      <p>{w.exp}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-carsDark mb-3 text-sm flex items-center gap-2">
              <Activity size={16} className="text-carsOrange" /> File a claim simulation
            </h3>
            
            <select 
              className="w-full bg-gray-50 border border-gray-200 text-carsDark text-sm rounded-xl px-4 py-3 mb-3 outline-none focus:border-carsBlue transition-colors appearance-none"
              value={selectedComp}
              onChange={(e) => {
                setSelectedComp(e.target.value);
                setClaimState('idle');
              }}
            >
              <option value="" disabled>Select a component to repair...</option>
              {mockData.warranties.map(w => (
                <option key={w.id} value={w.id}>{w.label}</option>
              ))}
            </select>

            {/* Smart upfront warning */}
            {selectedComp && selectedComp !== 'engine' && claimState === 'idle' && (
              <div className="mb-3 p-3 bg-amber-50 border border-amber-200 rounded-xl animate-in fade-in text-left">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="text-amber-600 shrink-0 mt-0.5" size={14} />
                  <p className="text-xs text-amber-800">
                    This component shows <b>{selectedCompData?.status}</b> coverage, which expired on [date] — filing will likely be denied. Proceed anyway?
                  </p>
                </div>
              </div>
            )}

            <button 
              onClick={handleClaimAfter}
              disabled={!selectedComp}
              className={`w-full font-semibold py-3 rounded-xl transition-colors ${
                !selectedComp ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-carsBlue text-white hover:bg-blue-700'
              }`}
            >
              Submit Claim
            </button>

            {/* Post-submission state */}
            {claimState === 'success' && (
              <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-left animate-in fade-in slide-in-from-top-2">
                <div className="flex items-start gap-3">
                  <CheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-semibold text-emerald-800 text-sm">Claim Approved</h4>
                    <p className="text-emerald-700 text-xs mt-1">Covered under your 12-month engine warranty.</p>
                  </div>
                </div>
              </div>
            )}

            {claimState === 'error' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-left animate-in fade-in slide-in-from-top-2">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="text-red-500 shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="font-semibold text-red-800 text-sm">Claim Denied</h4>
                    <p className="text-red-600 text-xs mt-1">As warned above, this component is outside your coverage period.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
