import React, { useState } from 'react';
import { Cpu, Camera, BatteryCharging, HardDrive, Monitor, CheckCircle, Sparkles, Database } from 'lucide-react';
import { PhoneIllustration } from './PhoneIllustration';
import { sounds } from '../utils/audio';

export const PhoneCard = ({ phone, onSelect, isSelected = false }) => {
  // First storage option selected by default
  const [selectedStorage, setSelectedStorage] = useState(
    phone.storageOptions && phone.storageOptions.length > 0 ? phone.storageOptions[0] : '256GB'
  );

  const handleStorageClick = (opt, e) => {
    e.stopPropagation();
    setSelectedStorage(opt);
    sounds.playPop();
  };

  return (
    <div
      className={`group relative rounded-3xl transition-all duration-300 flex flex-col justify-between overflow-hidden border ${
        isSelected
          ? 'bg-gradient-to-b from-slate-900 to-indigo-950/80 border-pink-500 shadow-2xl shadow-pink-500/20 ring-2 ring-pink-500/50'
          : 'bg-slate-900/80 hover:bg-slate-900 border-white/10 hover:border-white/25 shadow-xl hover:shadow-2xl hover:-translate-y-1'
      }`}
    >
      {/* Top ambient glow */}
      <div
        className="absolute -top-20 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40"
        style={{ backgroundColor: phone.primaryColor }}
      ></div>

      <div>
        {/* Top Badges */}
        <div className="p-5 pb-0 flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${phone.brandBadgeColor}`}>
            {phone.brand === 'Apple' ? 'Apple iPhone 🍎' : 'Samsung Galaxy 📱'}
          </span>
          <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/5">
            <Sparkles className="w-3 h-3 text-amber-400" />
            {phone.series}
          </span>
        </div>

        {/* Phone Illustration */}
        <div className="pt-2 pb-1">
          <PhoneIllustration type={phone.modelType} color={phone.primaryColor} />
        </div>

        {/* Title & Tagline */}
        <div className="px-5 text-center">
          <h3 className="text-xl font-bold text-white group-hover:text-pink-300 transition-colors">
            {phone.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2 min-h-[32px]">
            {phone.tagline}
          </p>
        </div>

        {/* Interactive Storage Capacity Selector */}
        <div className="mx-5 my-3 p-3 rounded-2xl bg-slate-950/70 border border-white/10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-300 uppercase tracking-wider">
              <Database className="w-3.5 h-3.5 text-pink-400" />
              <span>Select Storage:</span>
            </div>
            <span className="text-xs font-extrabold text-pink-300 bg-pink-500/10 px-2 py-0.5 rounded-full border border-pink-500/20">
              {selectedStorage}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
            {phone.storageOptions.map((opt) => {
              const isCurrent = opt === selectedStorage;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={(e) => handleStorageClick(opt, e)}
                  className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                    isCurrent
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/30 scale-105 border border-pink-400'
                      : 'bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 border border-white/5 hover:border-white/20'
                  }`}
                >
                  <span>{opt}</span>
                  {isCurrent && <span className="text-[10px]">✓</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Key Specs List */}
        <div className="p-5 space-y-2.5 text-xs text-slate-300 border-t border-white/5 bg-slate-950/40">
          <div className="flex items-start gap-2.5">
            <Monitor className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Display</span>
              <span>{phone.specs.display}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Cpu className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Processor</span>
              <span>{phone.specs.processor}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Camera className="w-4 h-4 text-pink-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Camera Setup</span>
              <span>{phone.specs.camera}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <BatteryCharging className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Battery &amp; Speed</span>
              <span>{phone.specs.battery}</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <HardDrive className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="leading-tight">
              <span className="text-slate-500 block text-[10px] uppercase font-semibold">Chosen Storage</span>
              <span className="font-semibold text-pink-300">{selectedStorage} Capacity</span>
            </div>
          </div>
        </div>

        {/* Highlights Tags */}
        <div className="px-5 py-3 flex flex-wrap gap-1.5 bg-slate-950/70 border-t border-white/5">
          {phone.highlights.map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded-md bg-white/5 text-[11px] text-slate-300 font-medium"
            >
              ✓ {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="p-5 pt-3 bg-slate-950/70">
        <button
          type="button"
          onClick={() => {
            sounds.playPop();
            onSelect(phone, selectedStorage);
          }}
          className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
            isSelected
              ? 'bg-pink-500 text-white shadow-pink-500/30'
              : 'bg-gradient-to-r from-pink-500/90 to-purple-600/90 hover:from-pink-500 hover:to-purple-600 text-white hover:shadow-lg hover:shadow-pink-500/25 active:scale-95'
          }`}
        >
          {isSelected ? (
            <>
              <CheckCircle className="w-4 h-4" />
              <span>Selected {selectedStorage}!</span>
            </>
          ) : (
            <>
              <span>Select {phone.name} ({selectedStorage})</span>
              <span className="text-base">🎁</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
