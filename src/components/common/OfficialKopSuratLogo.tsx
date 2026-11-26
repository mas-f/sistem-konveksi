'use client';

import React from 'react';

interface OfficialKopSuratLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

/**
 * OfficialKopSuratLogo
 * Komponen resmi lambang PT ARMEY DIGITAMA NUSANTARA untuk Kop Surat Resmi:
 * Menampilkan Squircle Ungu-Indigo Bergradasi Mewah dengan Monogram Geometris Putih Presisi,
 * persis seperti acuan desain visual yang diinginkan.
 */
export const OfficialKopSuratLogo: React.FC<OfficialKopSuratLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const sizeMap: Record<string, { className: string; style: React.CSSProperties }> = {
    sm: {
      className: 'w-10 h-10 p-1.5 rounded-xl',
      style: { width: '40px', height: '40px', minWidth: '40px', minHeight: '40px', maxWidth: '40px', maxHeight: '40px' },
    },
    md: {
      className: 'w-12 h-12 sm:w-14 sm:h-14 p-2 sm:p-2.5 rounded-2xl',
      style: { width: '48px', height: '48px', minWidth: '48px', minHeight: '48px', maxWidth: '56px', maxHeight: '56px' },
    },
    lg: {
      className: 'w-16 h-16 p-3 rounded-2xl',
      style: { width: '64px', height: '64px', minWidth: '64px', minHeight: '64px', maxWidth: '64px', maxHeight: '64px' },
    },
    xl: {
      className: 'w-20 h-20 p-3.5 rounded-3xl',
      style: { width: '80px', height: '80px', minWidth: '80px', minHeight: '80px', maxWidth: '80px', maxHeight: '80px' },
    },
  };

  const config = sizeMap[size] || sizeMap.md;

  return (
    <div
      className={`relative shrink-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-600 border border-white/20 shadow-md shadow-purple-600/30 select-none ${config.className} ${className}`}
      style={{
        ...config.style,
        // Pastikan latar ungu gradasi tetap dicetak tajam & utuh saat cetak PDF / Print A4
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* Gambar Monogram Putih Transparan ARMEY */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/armey-official-emblem-transparent.png"
        alt="Logo ARMEY CUSTOM"
        className="w-full h-full max-w-full max-h-full object-contain filter contrast-125 brightness-110 drop-shadow-xs pointer-events-none"
        style={{
          imageRendering: 'crisp-edges',
        }}
      />
    </div>
  );
};

/**
 * OfficialKopSuratBrandHeader
 * Unit Kop Surat lengkap: Logo Squircle Ungu + "ARMEY CUSTOM" + "PT ARMEY DIGITAMA NUSANTARA"
 */
interface OfficialKopSuratBrandHeaderProps {
  subtitle?: string;
  addressLines?: string[];
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const OfficialKopSuratBrandHeader: React.FC<OfficialKopSuratBrandHeaderProps> = ({
  subtitle = 'PT ARMEY DIGITAMA NUSANTARA',
  addressLines,
  size = 'md',
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      {/* Logo Squircle Ungu */}
      <OfficialKopSuratLogo size={size} />

      {/* Typography Brand Resmi */}
      <div>
        <h1 className="text-2xl sm:text-[26px] font-black tracking-tight text-slate-950 leading-none">
          ARMEY <span className="text-[#8B5CF6]">CUSTOM</span>
        </h1>
        <p className="text-xs sm:text-[13px] font-bold text-slate-500 tracking-wider uppercase mt-1">
          {subtitle}
        </p>

        {addressLines && addressLines.length > 0 && (
          <div className="text-[9.5px] text-slate-500 mt-1 leading-relaxed">
            {addressLines.map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
