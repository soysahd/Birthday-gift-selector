import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { 
  Download, 
  Copy, 
  Share2, 
  Check, 
  Sparkles, 
  Heart, 
  Gift, 
  Edit3, 
  Palette, 
  PartyPopper, 
  RotateCcw, 
  Smartphone,
  ExternalLink,
  MessageCircle,
  Volume2,
  VolumeX,
  Database
} from 'lucide-react';
import { CARD_THEMES } from './CardThemes';
import { PhoneIllustration } from './PhoneIllustration';
import { sounds } from '../utils/audio';

export const BirthdayCard = ({
  akkaName,
  malliName,
  selectedPhone,
  selectedStorage = '256GB',
  onChangeGift,
  onEditNames
}) => {
  const [selectedThemeKey, setSelectedThemeKey] = useState('midnightGold');
  
  // Clean full gift title with storage e.g. "iPhone 18 Pro Max — 512GB"
  const fullGiftTitle = `${selectedPhone.name} — ${selectedStorage}`;

  const [customWish, setCustomWish] = useState(
    `Wishing my amazing brother ${malliName} a year full of massive success, boundless happiness, and epic moments! Enjoy your brand new ${fullGiftTitle}! You deserve all the greatest things in life.`
  );
  const [malliReply, setMalliReply] = useState(
    `Thank you so much ${akkaName} Akka! You are truly the best sister in the universe! ❤️`
  );
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [copiedToast, setCopiedToast] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [soundActive, setSoundActive] = useState(true);

  const cardRef = useRef(null);
  const theme = CARD_THEMES[selectedThemeKey];

  // Update default wish if phone changes
  useEffect(() => {
    setCustomWish(
      `Wishing my amazing brother ${malliName} a year full of massive success, boundless happiness, and epic moments! Enjoy your brand new ${fullGiftTitle}! You deserve all the greatest things in life.`
    );
  }, [selectedPhone.name, selectedStorage, malliName]);

  // Fire celebratory confetti on mount
  useEffect(() => {
    fireConfetti();
  }, []);

  const fireConfetti = () => {
    sounds.playFanfare();
    const duration = 2.5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  };

  const whatsAppText = `Hi ${akkaName} Akka! For my birthday gift, I picked: ${fullGiftTitle} 🎁\n\n"${malliReply}"`;

  const handleCopyWhatsApp = () => {
    sounds.playTing();
    navigator.clipboard.writeText(whatsAppText).then(() => {
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 3500);
    }).catch(() => {
      alert('Copied: ' + whatsAppText);
    });
  };

  const handleOpenWhatsApp = () => {
    sounds.playPop();
    const url = `https://wa.me/?text=${encodeURIComponent(whatsAppText)}`;
    window.open(url, '_blank');
  };

  const handleDownloadCard = async () => {
    if (!cardRef.current) return;
    setIsDownloading(true);
    sounds.playPop();

    try {
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: null,
        logging: false,
      });

      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      const filename = `Birthday-Card-${malliName}-${selectedPhone.name.replace(/\s+/g, '-')}-${selectedStorage}.png`;
      link.href = image;
      link.download = filename;
      link.click();

      setDownloadSuccess(true);
      sounds.playTing();
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to export card image:', err);
      alert('Could not download image. Please take a quick screenshot of the card!');
    } finally {
      setIsDownloading(false);
    }
  };

  const toggleSound = () => {
    const nextState = sounds.toggle();
    setSoundActive(nextState);
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      
      {/* Top Navigation & Status */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 mb-8 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Step 3: Interactive Birthday Card Generated!</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {malliName}'s Birthday Gift Card 🎂
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Personalized with love from {akkaName} Akka • Chosen: <span className="text-pink-300 font-semibold">{fullGiftTitle}</span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Confetti button */}
          <button
            onClick={() => fireConfetti()}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-pink-300 text-xs font-semibold cursor-pointer transition-all hover:scale-105"
            title="Pop more confetti!"
          >
            <PartyPopper className="w-4 h-4" />
          </button>

          {/* Sound toggle */}
          <button
            onClick={toggleSound}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-all"
            title={soundActive ? 'Mute Sound Effects' : 'Enable Sound Effects'}
          >
            {soundActive ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Change Gift Button */}
          <button
            onClick={() => {
              sounds.playPop();
              onChangeGift();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-pink-400" />
            <span>Change Gift</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Controls on left / Card Preview on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Control Column (Themes, Notes, Actions) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Selected Gift Summary Pill */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-indigo-500/10 border border-pink-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center text-xl">
                🎁
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-pink-400 block tracking-wider">Confirmed Selection:</span>
                <span className="text-sm font-extrabold text-white">{fullGiftTitle}</span>
              </div>
            </div>
            <button
              onClick={onChangeGift}
              className="text-xs text-pink-400 hover:text-pink-300 underline font-semibold cursor-pointer"
            >
              Modify
            </button>
          </div>

          {/* 1. Theme Selector */}
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Palette className="w-4 h-4 text-pink-400" />
              <span>Card Color Theme (3 Styles)</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {Object.values(CARD_THEMES).map((thm) => {
                const isActive = thm.id === selectedThemeKey;
                return (
                  <button
                    key={thm.id}
                    onClick={() => {
                      sounds.playPop();
                      setSelectedThemeKey(thm.id);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isActive
                        ? 'border-pink-500 bg-pink-500/10 ring-2 ring-pink-500/30'
                        : 'border-white/10 bg-slate-900/50 hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="text-xs font-bold text-white line-clamp-1">{thm.name}</div>
                    <div className="text-[10px] text-slate-400 mt-1 line-clamp-1">
                      {thm.id === 'midnightGold' ? 'Luxury Gold' : thm.id === 'pastelParty' ? 'Cute Pastel' : 'Neon Tech'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Customize Wish & Note */}
          <div className="p-5 rounded-2xl glass-panel border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Edit3 className="w-4 h-4 text-purple-400" />
                <span>Customize Note &amp; Messages</span>
              </div>
              <button
                onClick={() => setIsEditingNote(!isEditingNote)}
                className="text-xs text-pink-400 hover:text-pink-300 font-medium cursor-pointer"
              >
                {isEditingNote ? 'Done' : 'Edit Notes'}
              </button>
            </div>

            {isEditingNote ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Akka's Birthday Wish:
                  </label>
                  <textarea
                    rows={3}
                    value={customWish}
                    onChange={(e) => setCustomWish(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                    Malli's Reply / Thank You Note:
                  </label>
                  <input
                    type="text"
                    value={malliReply}
                    onChange={(e) => setMalliReply(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500"
                  />
                </div>
              </div>
            ) : (
              <div className="text-xs text-slate-400 space-y-2">
                <p className="line-clamp-2 italic">
                  "{customWish}"
                </p>
                <p className="text-[11px] text-pink-400">
                  Reply: "{malliReply}"
                </p>
              </div>
            )}
          </div>

          {/* 3. Primary Share & Download Actions */}
          <div className="space-y-3">
            {/* Download Card as Image */}
            <button
              onClick={handleDownloadCard}
              disabled={isDownloading}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-bold text-sm sm:text-base transition-all shadow-lg shadow-pink-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-5 h-5" />
              <span>{isDownloading ? 'Generating Card PNG...' : 'Download Birthday Card as Image 📸'}</span>
            </button>

            {/* WhatsApp Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={handleCopyWhatsApp}
                className="py-3 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:border-pink-500"
              >
                {copiedToast ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-pink-400" />}
                <span>{copiedToast ? 'Message Copied!' : 'Copy for WhatsApp 📋'}</span>
              </button>

              <button
                onClick={handleOpenWhatsApp}
                className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-600/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open in WhatsApp 💬</span>
              </button>
            </div>

            {/* Toast feedback */}
            {copiedToast && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs text-center flex items-center justify-center gap-2 animate-fadeIn">
                <Check className="w-4 h-4" />
                <span>Copied to clipboard: "Hi {akkaName} Akka! For my birthday gift, I picked: {fullGiftTitle} 🎁"</span>
              </div>
            )}

            {downloadSuccess && (
              <div className="p-3 rounded-xl bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs text-center flex items-center justify-center gap-2 animate-fadeIn">
                <Check className="w-4 h-4" />
                <span>Card image downloaded successfully! 📸</span>
              </div>
            )}
          </div>

        </div>

        {/* Right Column: Live Preview Birthday Card */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          <div className="w-full flex items-center justify-between text-xs text-slate-400 mb-2 px-1">
            <span className="flex items-center gap-1 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Live Card Preview
            </span>
            <span className="text-[11px] text-slate-500">
              Style: {theme.name}
            </span>
          </div>

          {/* The Actual Digital Birthday Card to capture and preview */}
          <div
            ref={cardRef}
            className={`w-full max-w-xl rounded-3xl p-6 sm:p-9 ${theme.cardBg} ${theme.borderStyle} transition-all duration-300 relative overflow-hidden select-none`}
            style={{ minHeight: '620px' }}
          >
            {/* Ambient Corner Ornaments */}
            <div className="absolute top-0 right-0 p-6 pointer-events-none opacity-20 text-6xl">
              🎂
            </div>
            <div className="absolute bottom-0 left-0 p-6 pointer-events-none opacity-15 text-5xl">
              ✨
            </div>

            {/* Top Header / Sister Seal */}
            <div className="flex items-center justify-between pb-6 border-b border-white/10 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 border border-white/20 text-xl shadow-inner">
                  🎉
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                    A Sister's Birthday Surprise
                  </div>
                  <div className={`text-xs font-semibold ${theme.accentText}`}>
                    From {akkaName} Akka to {malliName}
                  </div>
                </div>
              </div>

              <div className={`px-3 py-1 rounded-full text-[11px] font-bold tracking-wider border ${theme.badgeBg}`}>
                ★ BIRTHDAY EDITION ★
              </div>
            </div>

            {/* Main Greeting */}
            <div className="text-center py-6 relative z-10 space-y-2">
              <div className="text-3xl sm:text-4xl">🎂 🎈 🥳</div>
              <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight ${theme.titleFont} bg-gradient-to-r ${theme.titleGradient} bg-clip-text text-transparent`}>
                Happy Birthday, {malliName}!
              </h2>
              <p className={`text-xs sm:text-sm font-medium tracking-wide ${theme.accentText}`}>
                May all your biggest dreams turn into reality this year!
              </p>
            </div>

            {/* Highlighted Chosen Gift Box with Model & Storage */}
            <div className={`my-4 p-4 sm:p-5 rounded-2xl ${theme.giftBoxBg} border relative z-10 shadow-lg`}>
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                  <Gift className="w-4 h-4 text-pink-400" />
                  <span>Chosen Birthday Gift</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/40">
                    💾 {selectedStorage}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Confirmed 🎁
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-24 h-24 shrink-0 flex items-center justify-center bg-black/40 rounded-xl border border-white/10 p-1">
                  <PhoneIllustration type={selectedPhone.modelType} color={selectedPhone.primaryColor} className="w-full h-20" />
                </div>
                <div className="text-center sm:text-left space-y-1">
                  <h4 className="text-lg font-extrabold text-white">
                    {selectedPhone.name}
                  </h4>
                  <div className="inline-block px-2 py-0.5 rounded-md bg-white/10 text-xs font-bold text-pink-300">
                    Storage Capacity: {selectedStorage}
                  </div>
                  <p className="text-xs text-slate-300 font-medium">
                    {selectedPhone.tagline}
                  </p>
                  <p className="text-[11px] text-slate-400 pt-1">
                    ⚡ {selectedPhone.specs.display} • {selectedPhone.specs.processor}
                  </p>
                </div>
              </div>
            </div>

            {/* Heartfelt Birthday Wish Quote */}
            <div className={`p-4 sm:p-5 rounded-2xl my-4 text-xs sm:text-sm leading-relaxed ${theme.quoteBg} relative z-10`}>
              <p className="italic">
                "{customWish}"
              </p>
              <div className="mt-3 text-right font-bold text-xs">
                — With all my love, <span className={theme.accentText}>{akkaName} Akka</span> ❤️
              </div>
            </div>

            {/* Malli's Reply Note Badge */}
            {malliReply && (
              <div className="my-3 p-3 rounded-xl bg-black/30 border border-white/10 text-xs text-slate-300 flex items-center justify-between gap-2 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="text-base">💬</span>
                  <div>
                    <span className="font-semibold text-white block text-[11px]">{malliName}'s Reply:</span>
                    <span className="italic text-slate-300">"{malliReply}"</span>
                  </div>
                </div>
                <Heart className="w-4 h-4 text-rose-500 shrink-0 fill-rose-500 animate-pulse" />
              </div>
            )}

            {/* Card Footer */}
            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 relative z-10">
              <span className="flex items-center gap-1">
                <span>✨ Sister &amp; Brother Forever</span>
              </span>
              <span>
                {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>

          </div>

          <p className="text-[11px] text-slate-500 mt-3 text-center">
            💡 Click "Download Birthday Card as Image" to save the high-resolution PNG or send the WhatsApp message directly to Akka!
          </p>

        </div>

      </div>

    </div>
  );
};
