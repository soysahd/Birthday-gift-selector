import React, { useState } from 'react';
import { Gift, Heart, Sparkles, User, ArrowRight, PartyPopper } from 'lucide-react';
import { sounds } from '../utils/audio';

export const WelcomeScreen = ({ akkaName, setAkkaName, malliName, setMalliName, onStart }) => {
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!akkaName.trim() || !malliName.trim()) {
      setError('Please enter both Akka\'s name and Malli\'s name to continue the surprise! 🎈');
      sounds.playPop();
      return;
    }
    setError('');
    sounds.playFanfare();
    onStart();
  };

  const handleQuickFill = () => {
    setAkkaName('Dilukshi');
    setMalliName('Dilshan');
    setError('');
    sounds.playPop();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl pointer-events-none animate-float-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-float-medium delay-1000"></div>
      <div className="absolute top-3/4 left-1/3 w-80 h-80 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>

      {/* Floating Animated Balloons / Celebratory Badges */}
      <div className="absolute top-10 left-8 md:left-24 animate-float-slow pointer-events-none text-4xl select-none">
        🎈
      </div>
      <div className="absolute top-20 right-10 md:right-28 animate-float-medium delay-1000 pointer-events-none text-5xl select-none">
        🎁
      </div>
      <div className="absolute bottom-16 left-12 md:left-32 animate-float-medium delay-2000 pointer-events-none text-4xl select-none">
        🎂
      </div>
      <div className="absolute bottom-24 right-12 md:right-36 animate-float-slow delay-3000 pointer-events-none text-5xl select-none">
        🥳
      </div>
      <div className="absolute top-1/2 left-6 md:left-16 animate-pulse-subtle pointer-events-none text-3xl select-none">
        ✨
      </div>
      <div className="absolute top-1/3 right-6 md:right-20 animate-pulse-subtle delay-1000 pointer-events-none text-3xl select-none">
        🎉
      </div>

      {/* Main Glass Welcome Card */}
      <div className="relative z-10 w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/20">
        
        {/* Festive Badge */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 text-pink-300 text-xs sm:text-sm font-semibold tracking-wide">
            <Sparkles className="w-4 h-4 text-pink-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Special Sister &amp; Brother Birthday Celebration</span>
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center space-y-3 mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-pink-400 via-rose-300 to-amber-300 bg-clip-text text-transparent">
            Happy Birthday! 🎉
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md mx-auto">
            Create a special birthday surprise! Enter Akka's name and Malli's name below to start picking the gift.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Akka's Name */}
          <div className="space-y-2 text-left">
            <label className="block text-xs font-semibold uppercase tracking-wider text-pink-300">
              Akka's Name (Older Sister) 🌸
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-pink-400">
                <Heart className="w-5 h-5 group-focus-within:scale-110 transition-transform" />
              </div>
              <input
                type="text"
                value={akkaName}
                onChange={(e) => {
                  setAkkaName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Dilukshi"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-pink-500/60 focus:border-pink-500 transition-all text-base"
              />
            </div>
          </div>

          {/* Malli's Name */}
          <div className="space-y-2 text-left">
            <label className="block text-xs font-semibold uppercase tracking-wider text-purple-300">
              Malli's Name (Birthday Brother) 🎂
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-purple-400">
                <User className="w-5 h-5 group-focus-within:scale-110 transition-transform" />
              </div>
              <input
                type="text"
                value={malliName}
                onChange={(e) => {
                  setMalliName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g., Dilshan"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/60 focus:border-purple-500 transition-all text-base"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs sm:text-sm text-center flex items-center justify-center gap-2 animate-bounce">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {/* Quick Pre-fill helper */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
            <span>Want a quick example?</span>
            <button
              type="button"
              onClick={handleQuickFill}
              className="text-pink-400 hover:text-pink-300 underline font-medium cursor-pointer transition-colors"
            >
              Quick-fill "Dilukshi &amp; Dilshan"
            </button>
          </div>

          {/* Action Button */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-4 px-6 rounded-2xl font-bold text-white text-base sm:text-lg bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-400 hover:via-rose-400 hover:to-purple-500 transition-all transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg shadow-pink-500/30 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <span>Start &amp; Pick Your Gift</span>
              <span className="text-xl group-hover:scale-125 transition-transform">🎁</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>

        {/* Footer info */}
        <div className="mt-8 pt-6 border-t border-white/10 text-center">
          <p className="text-xs text-slate-400 flex items-center justify-center gap-2">
            <span>Made with brotherly &amp; sisterly love</span>
            <span>❤️</span>
            <span>•</span>
            <PartyPopper className="w-3.5 h-3.5 text-amber-400 inline" />
            <span>Interactive Gift &amp; Card Maker</span>
          </p>
        </div>

      </div>
    </div>
  );
};
