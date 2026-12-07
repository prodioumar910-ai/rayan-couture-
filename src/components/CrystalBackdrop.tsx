import React from 'react';

export const CrystalBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#FAF7F2]"
    >
      {/* Radiant multi-stop luminous gradients */}
      <div
        className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(232,215,194,0.85) 0%, rgba(168,117,79,0.18) 52%, rgba(250,247,242,0) 75%)',
        }}
      />
      <div
        className="absolute top-[18%] -right-40 w-[640px] h-[640px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(36,59,96,0.16) 0%, rgba(16,29,53,0.06) 55%, rgba(250,247,242,0) 75%)',
        }}
      />
      <div
        className="absolute top-[52%] -left-24 w-[520px] h-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(216,62,92,0.11) 0%, rgba(232,215,194,0.35) 50%, rgba(250,247,242,0) 75%)',
        }}
      />
      <div
        className="absolute -bottom-32 right-[12%] w-[560px] h-[560px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(232,215,194,0.75) 0%, rgba(36,59,96,0.1) 55%, rgba(250,247,242,0) 75%)',
        }}
      />

      {/* Faceted translucent crystal prism — Top Right */}
      <svg
        viewBox="0 0 360 360"
        fill="none"
        className="crystal-float-slow absolute -top-10 right-[4%] w-[280px] sm:w-[340px] h-auto opacity-75"
      >
        <defs>
          <linearGradient id="prismA1" x1="40" y1="20" x2="320" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E8D7C2" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#243B60" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="prismA2" x1="80" y1="60" x2="280" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#A8754F" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <polygon points="180,18 322,108 268,295 88,282 44,122" fill="url(#prismA1)" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
        <polygon points="180,18 322,108 192,164" fill="url(#prismA2)" stroke="#A8754F" strokeOpacity="0.22" strokeWidth="0.8" />
        <polygon points="180,18 192,164 44,122" fill="#FFFFFF" fillOpacity="0.32" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="0.8" />
        <polygon points="192,164 322,108 268,295" fill="#243B60" fillOpacity="0.06" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="0.8" />
        <polygon points="192,164 268,295 88,282" fill="#E8D7C2" fillOpacity="0.22" stroke="#A8754F" strokeOpacity="0.18" strokeWidth="0.8" />
      </svg>

      {/* Faceted translucent crystal shard — Mid Left */}
      <svg
        viewBox="0 0 280 340"
        fill="none"
        className="crystal-float-reverse absolute top-[38%] -left-16 w-[220px] sm:w-[270px] h-auto opacity-70"
      >
        <defs>
          <linearGradient id="prismB1" x1="20" y1="10" x2="250" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#E8D7C2" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#D83E5C" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        <polygon points="140,16 254,132 198,314 54,264 26,118" fill="url(#prismB1)" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1" />
        <polygon points="140,16 254,132 134,174" fill="#FFFFFF" fillOpacity="0.36" stroke="#A8754F" strokeOpacity="0.2" strokeWidth="0.8" />
        <polygon points="134,174 198,314 54,264" fill="#243B60" fillOpacity="0.05" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.8" />
      </svg>

      {/* Faceted translucent crystal prism — Lower Right */}
      <svg
        viewBox="0 0 300 300"
        fill="none"
        className="crystal-float-slow absolute bottom-[8%] -right-14 w-[240px] sm:w-[300px] h-auto opacity-65"
      >
        <defs>
          <linearGradient id="prismC1" x1="20" y1="20" x2="280" y2="280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#E8D7C2" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#243B60" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <polygon points="150,20 274,104 228,266 70,256 26,114" fill="url(#prismC1)" stroke="#FFFFFF" strokeOpacity="0.68" strokeWidth="1" />
        <polygon points="150,20 162,150 274,104" fill="#FFFFFF" fillOpacity="0.38" stroke="#A8754F" strokeOpacity="0.2" strokeWidth="0.8" />
        <polygon points="162,150 228,266 70,256" fill="#A8754F" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.8" />
      </svg>
    </div>
  );
};
