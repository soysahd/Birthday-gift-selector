import React, { useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { PhoneGrid } from './components/PhoneGrid';
import { BirthdayCard } from './components/BirthdayCard';
import { Sparkles, Gift, Heart, ArrowLeft } from 'lucide-react';
import { sounds } from './utils/audio';

function App() {
  const [step, setStep] = useState(1);
  const [akkaName, setAkkaName] = useState('Dilukshi');
  const [malliName, setMalliName] = useState('Dilshan');
  const [selectedPhone, setSelectedPhone] = useState(null);
  const [selectedStorage, setSelectedStorage] = useState('256GB');

  const handleStart = () => {
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPhone = (phone, storage) => {
    setSelectedPhone(phone);
    setSelectedStorage(storage || (phone.storageOptions && phone.storageOptions[0]) || '256GB');
    setStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEditNames = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeGift = () => {
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans relative selection:bg-pink-500 selection:text-white">
      
      {/* Top Floating App Banner / Step Tracker (visible on Step 2 and 3) */}
      {step > 1 && (
        <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/80 border-b border-white/10 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm">
            
            {/* Left Brand */}
            <div className="flex items-center gap-2">
              <span className="text-xl">🎁</span>
              <span className="font-extrabold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent hidden sm:inline">
                Akka &amp; Malli Birthday Surprise
              </span>
              <span className="text-slate-400 hidden md:inline">• {malliName}'s Birthday</span>
            </div>

            {/* Stepper Progress */}
            <div className="flex items-center gap-1.5 sm:gap-3 text-xs font-semibold">
              <button
                onClick={() => {
                  sounds.playPop();
                  setStep(1);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  step === 1 ? 'bg-pink-500/20 text-pink-300' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">1</span>
                <span>Names</span>
              </button>

              <span className="text-slate-600">→</span>

              <button
                onClick={() => {
                  sounds.playPop();
                  setStep(2);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                  step === 2 ? 'bg-pink-500/20 text-pink-300 font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">2</span>
                <span>Pick Phone</span>
              </button>

              <span className="text-slate-600">→</span>

              <span
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg ${
                  step === 3 ? 'bg-emerald-500/20 text-emerald-300 font-bold' : 'text-slate-600'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-slate-800 flex items-center justify-center text-[10px]">3</span>
                <span>Birthday Card</span>
              </span>
            </div>

          </div>
        </header>
      )}

      {/* Main Step Content */}
      <main className="flex-1">
        {step === 1 && (
          <WelcomeScreen
            akkaName={akkaName}
            setAkkaName={setAkkaName}
            malliName={malliName}
            setMalliName={setMalliName}
            onStart={handleStart}
          />
        )}

        {step === 2 && (
          <PhoneGrid
            akkaName={akkaName}
            malliName={malliName}
            onSelectPhone={handleSelectPhone}
            onEditNames={handleEditNames}
          />
        )}

        {step === 3 && selectedPhone && (
          <BirthdayCard
            akkaName={akkaName}
            malliName={malliName}
            selectedPhone={selectedPhone}
            selectedStorage={selectedStorage}
            onChangeGift={handleChangeGift}
            onEditNames={handleEditNames}
          />
        )}
      </main>

      {/* Subtle Footer */}
      <footer className="py-6 text-center text-xs text-slate-500 border-t border-white/5">
        <p className="flex items-center justify-center gap-1.5">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500 inline" />
          <span>for {akkaName} &amp; {malliName}</span>
          <span>•</span>
          <span>Birthday Phone Selector &amp; Card Generator</span>
        </p>
      </footer>

    </div>
  );
}

export default App;
