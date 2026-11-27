import React, { useState } from 'react';
import { ArrowLeft, Edit3, Smartphone, Sparkles, PlusCircle, Search, HelpCircle, Database } from 'lucide-react';
import { PHONES } from '../data/phones';
import { PhoneCard } from './PhoneCard';
import { sounds } from '../utils/audio';

export const PhoneGrid = ({ akkaName, malliName, onSelectPhone, onEditNames }) => {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [customModel, setCustomModel] = useState('');
  const [customStorage, setCustomStorage] = useState('512GB');
  const [customSpecs, setCustomSpecs] = useState('');
  const [customNote, setCustomNote] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customError, setCustomError] = useState('');

  // Primary Brand Filter Tabs requested by user:
  // "All Phones", "Apple iPhone 🍎", and "Samsung Galaxy 📱"
  const filterTabs = [
    { id: 'All', label: 'All Phones 🌟', count: PHONES.length },
    { id: 'Apple', label: 'Apple iPhone 🍎', count: PHONES.filter(p => p.brand === 'Apple').length },
    { id: 'Samsung', label: 'Samsung Galaxy 📱', count: PHONES.filter(p => p.brand === 'Samsung').length },
  ];

  const filteredPhones = selectedBrand === 'All'
    ? PHONES
    : PHONES.filter((p) => p.brand.toLowerCase() === selectedBrand.toLowerCase());

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!customModel.trim()) {
      setCustomError('Please type the smartphone name or model you wish for!');
      sounds.playPop();
      return;
    }

    const customPhoneObj = {
      id: 'custom-' + Date.now(),
      name: customModel.trim(),
      brand: 'Custom Wish',
      series: 'Custom Wish',
      brandBadgeColor: 'bg-purple-600/20 text-purple-400 border-purple-500/30',
      tagline: customNote.trim() || `${malliName}'s special birthday request`,
      accentColor: 'from-purple-600 to-pink-600',
      primaryColor: '#c084fc',
      modelType: 'custom',
      storageOptions: ['128GB', '256GB', '512GB', '1TB'],
      specs: {
        display: customSpecs.trim() || 'Custom Display Specs Requested',
        processor: 'Flagship Performance Spec',
        camera: 'High Resolution Custom Camera',
        battery: 'All-Day Fast Charging Battery',
        storage: `${customStorage} Custom Storage Capacity`,
      },
      highlights: ['Custom Requested Gift', `Selected by ${malliName}`, `Gifted by ${akkaName} Akka`],
      cardGradient: 'from-slate-900 via-purple-950/40 to-slate-900',
    };

    sounds.playFanfare();
    onSelectPhone(customPhoneObj, customStorage);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-8 border-b border-white/10">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-500/30 text-pink-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-pink-400" />
            <span>Step 2: Birthday Gift Selection</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            <span className="text-pink-400">{malliName}</span>, Choose Your Birthday Phone from{' '}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              {akkaName} Akka!
            </span>{' '}
            📱
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Browse the flagship Apple iPhone &amp; Samsung Galaxy lineup, choose your desired storage, and confirm your gift!
          </p>
        </div>

        {/* Edit Names Button */}
        <button
          onClick={() => {
            sounds.playPop();
            onEditNames();
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 text-xs sm:text-sm font-semibold transition-all hover:border-pink-500/50 cursor-pointer shadow-sm group shrink-0"
        >
          <Edit3 className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
          <span>Edit Names ({akkaName} &amp; {malliName})</span>
        </button>
      </div>

      {/* Brand Filter Tabs (Top of Phone List) */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {filterTabs.map((tab) => {
          const isActive = selectedBrand === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playPop();
                setSelectedBrand(tab.id);
              }}
              className={`px-5 py-3 rounded-2xl text-sm sm:text-base font-bold transition-all cursor-pointer flex items-center gap-2 border shadow-sm ${
                isActive
                  ? 'bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 text-white border-transparent shadow-lg shadow-pink-500/25 scale-105'
                  : 'bg-slate-900/80 hover:bg-slate-800/90 text-slate-300 border-white/10 hover:border-white/20'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'}`}>
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Series Notice / Sub-indicator */}
      <div className="mt-4 text-center text-xs text-slate-400">
        Showing <span className="font-semibold text-white">{filteredPhones.length}</span> flagship smartphones with custom storage options
      </div>

      {/* Grid of Smartphones */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredPhones.map((phone) => (
          <PhoneCard
            key={phone.id}
            phone={phone}
            onSelect={(selectedPhone, storage) => {
              onSelectPhone(selectedPhone, storage);
            }}
          />
        ))}
      </div>

      {/* Custom Phone / Wish Card Section */}
      <div className="mt-14 pt-10 border-t border-white/10">
        <div className="max-w-3xl mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-400">
                <PlusCircle className="w-4 h-4" />
                <span>Have Another Dream Phone or Storage in Mind?</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                Custom Phone / Special Wish for {akkaName} Akka
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Want a specific model (e.g. Pixel, Special Edition color, 2TB storage)? Tell Akka right here!
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                sounds.playPop();
                setShowCustomForm(!showCustomForm);
              }}
              className="px-4 py-2 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 border border-purple-500/40 text-purple-200 text-xs sm:text-sm font-semibold transition-all cursor-pointer shrink-0"
            >
              {showCustomForm ? 'Collapse Form' : '✨ Add Custom Wish'}
            </button>
          </div>

          {showCustomForm && (
            <form onSubmit={handleCustomSubmit} className="space-y-4 pt-4 border-t border-white/10 animate-fadeIn">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-200">
                  Custom Smartphone Name &amp; Model *
                </label>
                <input
                  type="text"
                  value={customModel}
                  onChange={(e) => {
                    setCustomModel(e.target.value);
                    if (customError) setCustomError('');
                  }}
                  placeholder="e.g. iPhone 18 Pro Max Titanium White, Galaxy S26 Ultra Special Color..."
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 text-sm"
                />
              </div>

              {/* Storage Selection for Custom Wish */}
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-200">
                  Choose Storage Capacity:
                </label>
                <div className="flex flex-wrap gap-2">
                  {['128GB', '256GB', '512GB', '1TB', '2TB'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setCustomStorage(st);
                        sounds.playPop();
                      }}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        customStorage === st
                          ? 'bg-purple-500 text-white shadow-md shadow-purple-500/30'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-200">
                    Preferred Color / Specs (Optional)
                  </label>
                  <input
                    type="text"
                    value={customSpecs}
                    onChange={(e) => setCustomSpecs(e.target.value)}
                    placeholder="e.g. Natural Titanium, Deep Blue, Matte Black"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-200">
                    Special Note to Akka (Optional)
                  </label>
                  <input
                    type="text"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    placeholder="e.g. Akka please check if this color is available! 😃"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 text-sm"
                  />
                </div>
              </div>

              {customError && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs">
                  {customError}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white font-bold text-sm transition-all shadow-lg shadow-purple-500/25 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Select My Custom Gift ({customStorage})</span>
                  <span>🎁</span>
                </button>
              </div>
            </form>
          )}

        </div>
      </div>

    </div>
  );
};
