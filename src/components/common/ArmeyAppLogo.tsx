'use client';

import React from 'react';

interface ArmeyAppLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  className?: string;
}

export const ArmeyAppLogo: React.FC<ArmeyAppLogoProps> = ({
  size = 'md',
  showBadge = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'h-8 w-8',
    md: 'h-9 w-9 sm:h-10 sm:w-10',
    lg: 'h-14 w-14 sm:h-16 sm:w-16',
    xl: 'h-20 w-20 sm:h-24 sm:w-24',
  };

  return (
    <div className={`relative group shrink-0 flex items-center justify-center ${className}`}>
      {/* Logo Icon Kotak dengan BACKGROUND PURPLE SQUIRCLE MEWAH */}
      <div 
        className={`relative ${sizeClasses[size]} rounded-2xl shadow-md shadow-purple-600/30 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 select-none overflow-hidden`}
        style={{
          WebkitPrintColorAdjust: 'exact',
          printColorAdjust: 'exact',
        }}
      >
        <img
          src="/armey-logo-purple-squircle.png?v=9.0"
          alt="ARMEY CUSTOM Official Logo"
          className="w-full h-full object-contain drop-shadow-xs"
        />
      </div>

      {/* Status Online Ping Badge */}
      {showBadge && (
        <span 
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-emerald-600 shadow-xs animate-pulse" 
          title="ARMEY Sistem Aktif"
        />
      )}
    </div>
  );
};
