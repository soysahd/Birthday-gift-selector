import React from 'react';

export const PhoneIllustration = ({ type, color = '#3b82f6', className = 'w-full h-44' }) => {
  switch (type) {
    case 'apple-pro':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-amber-500/10 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Phone Body with Titanium Finish */}
            <rect x="20" y="10" width="120" height="200" rx="26" fill="#18181b" stroke="#a1a1aa" strokeWidth="2.5" />
            <rect x="23" y="13" width="114" height="194" rx="23" fill="#09090b" />
            
            {/* Screen Wallpaper preview */}
            <defs>
              <linearGradient id="appleProGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e1b4b" />
                <stop offset="45%" stopColor="#2e1065" />
                <stop offset="100%" stopColor="#b45309" />
              </linearGradient>
            </defs>
            <rect x="25" y="15" width="110" height="190" rx="21" fill="url(#appleProGrad)" opacity="0.9" />
            
            {/* Dynamic Island */}
            <rect x="62" y="21" width="36" height="10" rx="5" fill="#000000" stroke="#27272a" strokeWidth="0.8" />
            <circle cx="89" cy="26" r="2.5" fill="#1e1e24" />

            {/* Lock screen clock */}
            <text x="80" y="58" textAnchor="middle" fill="#ffffff" opacity="0.95" fontSize="18" fontWeight="bold" fontFamily="system-ui">09:41</text>
            <text x="80" y="72" textAnchor="middle" fill="#fde68a" opacity="0.85" fontSize="8" fontWeight="600">Apple Intelligence Active</text>

            {/* Titanium Frame highlights */}
            <line x1="20" y1="45" x2="20" y2="75" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            <line x1="140" y1="65" x2="140" y2="95" stroke="#fef08a" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

            {/* Back Triple Pro Camera preview plateau */}
            <rect x="52" y="105" width="56" height="56" rx="14" fill="#18181b" stroke="#3f3f46" strokeWidth="1.5" opacity="0.85" />
            {/* 3 Large Lenses */}
            <circle cx="68" cy="120" r="9" fill="#000000" stroke="#f59e0b" strokeWidth="1.6" />
            <circle cx="92" cy="120" r="9" fill="#000000" stroke="#f59e0b" strokeWidth="1.6" />
            <circle cx="80" cy="144" r="9" fill="#000000" stroke="#f59e0b" strokeWidth="1.6" />
            {/* LiDAR & Flash */}
            <circle cx="92" cy="142" r="3" fill="#38bdf8" opacity="0.8" />
            <circle cx="68" cy="142" r="2.5" fill="#fef08a" />

            <text x="80" y="185" textAnchor="middle" fill="#e4e4e7" fontSize="8" fontWeight="bold" letterSpacing="0.5">A20 / A19 PRO SILICON</text>
          </svg>
        </div>
      );

    case 'apple-base':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-pink-500/10 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Colorful Aluminum Body */}
            <rect x="22" y="10" width="116" height="200" rx="24" fill="#1e1b4b" stroke="#ec4899" strokeWidth="2" />
            <defs>
              <linearGradient id="appleBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="60%" stopColor="#831843" />
                <stop offset="100%" stopColor="#db2777" />
              </linearGradient>
            </defs>
            <rect x="25" y="13" width="110" height="194" rx="21" fill="url(#appleBaseGrad)" />
            
            {/* Dynamic Island */}
            <rect x="64" y="21" width="32" height="9" rx="4.5" fill="#000" stroke="#374151" strokeWidth="0.8" />
            <circle cx="89" cy="25.5" r="2" fill="#1f2937" />

            <text x="80" y="60" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="bold" fontFamily="system-ui">09:41</text>
            <text x="80" y="74" textAnchor="middle" fill="#fbcfe8" fontSize="8" fontWeight="600">Action Button Ready</text>

            {/* Back Dual Camera Pill */}
            <rect x="60" y="110" width="40" height="52" rx="14" fill="#09090b" stroke="#f472b6" strokeWidth="1.5" opacity="0.9" />
            <circle cx="80" cy="123" r="8" fill="#18181b" stroke="#f43f5e" strokeWidth="1.5" />
            <circle cx="80" cy="147" r="8" fill="#18181b" stroke="#f43f5e" strokeWidth="1.5" />
            <circle cx="70" cy="135" r="2.5" fill="#fef08a" />

            <text x="80" y="185" textAnchor="middle" fill="#fbcfe8" fontSize="8" fontWeight="bold">Super Retina XDR</text>
          </svg>
        </div>
      );

    case 'samsung-ultra':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-blue-500/15 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Sharp Boxy Ultra Body */}
            <rect x="22" y="10" width="116" height="200" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            <defs>
              <linearGradient id="samUltraGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#030712" />
                <stop offset="55%" stopColor="#1e3a8a" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            <rect x="25" y="13" width="110" height="194" rx="6" fill="url(#samUltraGrad)" />
            {/* Centered Infinity-O Punch Hole */}
            <circle cx="80" cy="22" r="3.2" fill="#000000" stroke="#1e293b" strokeWidth="0.8" />
            
            {/* Galaxy AI Stars Emblem */}
            <polygon points="80,52 83,60 91,60 85,65 87,73 80,68 73,73 75,65 69,60 77,60" fill="#67e8f9" opacity="0.9" />
            <text x="80" y="86" textAnchor="middle" fill="#bae6fd" fontSize="9" fontWeight="700">Galaxy AI Powered</text>
            <text x="80" y="98" textAnchor="middle" fill="#e0f2fe" fontSize="7" opacity="0.9">200MP Quad Optics</text>
            
            {/* Built-in S-Pen Stylus */}
            <g transform="translate(112, 105) rotate(25)">
              <rect x="0" y="0" width="6" height="60" rx="3" fill="#38bdf8" opacity="0.95" />
              <polygon points="0,60 6,60 3,68" fill="#0284c7" />
            </g>

            {/* Vertical Camera Ring Lenses */}
            <circle cx="42" cy="118" r="8" fill="#020617" stroke="#38bdf8" strokeWidth="1.6" />
            <circle cx="42" cy="140" r="8" fill="#020617" stroke="#38bdf8" strokeWidth="1.6" />
            <circle cx="42" cy="162" r="8" fill="#020617" stroke="#38bdf8" strokeWidth="1.6" />
            <circle cx="56" cy="128" r="4.5" fill="#020617" stroke="#38bdf8" strokeWidth="1" />
            <circle cx="56" cy="142" r="3" fill="#fef08a" />
          </svg>
        </div>
      );

    case 'samsung-base':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-sky-500/15 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Rounded Samsung Body */}
            <rect x="22" y="10" width="116" height="200" rx="20" fill="#0b1329" stroke="#38bdf8" strokeWidth="1.8" />
            <defs>
              <linearGradient id="samBaseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#082f49" />
                <stop offset="60%" stopColor="#0369a1" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
            </defs>
            <rect x="25" y="13" width="110" height="194" rx="18" fill="url(#samBaseGrad)" />
            <circle cx="80" cy="23" r="3" fill="#000" />

            <text x="80" y="65" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="bold">12:45</text>
            <text x="80" y="80" textAnchor="middle" fill="#bae6fd" fontSize="8" fontWeight="600">Dynamic AMOLED 2X</text>

            {/* Individual Floating Camera Rings */}
            <circle cx="45" cy="115" r="8.5" fill="#030712" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="45" cy="138" r="8.5" fill="#030712" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="45" cy="161" r="8.5" fill="#030712" stroke="#38bdf8" strokeWidth="1.5" />

            <text x="96" y="135" textAnchor="middle" fill="#e0f2fe" fontSize="9" fontWeight="bold">50MP OIS</text>
            <text x="96" y="148" textAnchor="middle" fill="#bae6fd" fontSize="7">Fast 45W</text>
          </svg>
        </div>
      );

    case 'samsung-fold':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-purple-500/15 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Dual Screen Fold Silhouette */}
            <rect x="15" y="15" width="130" height="190" rx="12" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2" />
            
            {/* Left Screen Pane */}
            <rect x="20" y="20" width="56" height="180" rx="6" fill="#09090b" stroke="#6b21a8" strokeWidth="1" />
            {/* Right Screen Pane */}
            <rect x="84" y="20" width="56" height="180" rx="6" fill="#09090b" stroke="#6b21a8" strokeWidth="1" />
            
            {/* Center Fold Spine / Hinge */}
            <rect x="76" y="15" width="8" height="190" fill="#3b0764" stroke="#a855f7" strokeWidth="0.8" />
            <line x1="80" y1="20" x2="80" y2="200" stroke="#e9d5ff" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.6" />

            {/* Split Screen Apps Demo */}
            <rect x="26" y="32" width="44" height="60" rx="4" fill="#2e1065" />
            <text x="48" y="55" textAnchor="middle" fill="#e9d5ff" fontSize="7" fontWeight="bold">APP 1</text>
            <rect x="26" y="100" width="44" height="85" rx="4" fill="#3b0764" />
            <text x="48" y="135" textAnchor="middle" fill="#e9d5ff" fontSize="7" fontWeight="bold">APP 2</text>

            <rect x="90" y="32" width="44" height="153" rx="4" fill="#1e1b4b" />
            <text x="112" y="90" textAnchor="middle" fill="#c084fc" fontSize="9" fontWeight="bold">7.6"</text>
            <text x="112" y="102" textAnchor="middle" fill="#ffffff" fontSize="7">MULTITASK</text>
            <text x="112" y="114" textAnchor="middle" fill="#d8b4fe" fontSize="6">BEAST</text>
          </svg>
        </div>
      );

    case 'samsung-flip':
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-pink-500/15 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            {/* Clamshell Top Half with Large FlexWindow */}
            <rect x="25" y="15" width="110" height="92" rx="16" fill="#0f172a" stroke="#f43f5e" strokeWidth="2" />
            {/* Large FlexWindow Screen */}
            <rect x="30" y="20" width="100" height="75" rx="12" fill="#881337" stroke="#fb7185" strokeWidth="1" />
            {/* Clock on FlexWindow */}
            <text x="80" y="55" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="bold">10:08</text>
            <text x="80" y="70" textAnchor="middle" fill="#ffe4e6" fontSize="7" fontWeight="600">FlexWindow Cover 3.9"</text>

            {/* Dual Cameras on top half */}
            <circle cx="48" cy="80" r="5" fill="#000" stroke="#f43f5e" strokeWidth="1.2" />
            <circle cx="62" cy="80" r="5" fill="#000" stroke="#f43f5e" strokeWidth="1.2" />

            {/* Center Hinge Line */}
            <rect x="23" y="107" width="114" height="8" rx="3" fill="#4c0519" stroke="#f43f5e" strokeWidth="1" />

            {/* Clamshell Bottom Half */}
            <rect x="25" y="115" width="110" height="90" rx="16" fill="#1e1b4b" stroke="#f43f5e" strokeWidth="2" />
            <rect x="30" y="120" width="100" height="80" rx="12" fill="#0f0728" />
            
            <text x="80" y="155" textAnchor="middle" fill="#fda4af" fontSize="10" fontWeight="bold">Pocket Perfect</text>
            <text x="80" y="172" textAnchor="middle" fill="#ffe4e6" fontSize="8">FlexCam Selfies</text>
          </svg>
        </div>
      );

    default:
      // Custom Phone / Wish illustration
      return (
        <div className={`relative flex items-center justify-center p-2 select-none ${className}`}>
          <div className="absolute inset-0 bg-purple-500/15 blur-xl rounded-full"></div>
          <svg viewBox="0 0 160 220" className="h-full drop-shadow-2xl">
            <rect x="22" y="10" width="116" height="200" rx="18" fill="#1e1b4b" stroke="#c084fc" strokeWidth="2" strokeDasharray="4 2" />
            <rect x="25" y="13" width="110" height="194" rx="16" fill="#0f0728" />
            
            {/* Gift Box Icon in center */}
            <circle cx="80" cy="85" r="32" fill="#581c87" opacity="0.6" />
            <text x="80" y="96" textAnchor="middle" fontSize="32">✨</text>
            
            <text x="80" y="140" textAnchor="middle" fill="#e9d5ff" fontSize="11" fontWeight="700">Malli's Special Wish</text>
            <text x="80" y="156" textAnchor="middle" fill="#c084fc" fontSize="8">Custom Model Selected</text>
            <text x="80" y="180" textAnchor="middle" fill="#f472b6" fontSize="16">🎁</text>
          </svg>
        </div>
      );
  }
};
