import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggle3DProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ThemeToggle3D: React.FC<ThemeToggle3DProps> = ({
  className = '',
  size = 'md',
  showLabel = false,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Subtle interactive 3D perspective tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x: Math.round(y), y: Math.round(x) });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Dimensions based on size
  const trackStyles = {
    sm: 'w-14 h-7.5 p-1',
    md: 'w-16 h-8.5 p-1',
    lg: 'w-20 h-10 p-1.5',
  }[size];

  const thumbSize = {
    sm: 'w-5.5 h-5.5',
    md: 'w-6.5 h-6.5',
    lg: 'w-7.5 h-7.5',
  }[size];

  const iconSize = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  }[size];

  const translateOffset = {
    sm: isDark ? 'translate-x-[26px]' : 'translate-x-0',
    md: isDark ? 'translate-x-[30px]' : 'translate-x-0',
    lg: isDark ? 'translate-x-[40px]' : 'translate-x-0',
  }[size];

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={isDark}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        title={isDark ? 'Activate Light Mode (#EFEDE6)' : 'Activate Dark Mode (Pure Black)'}
        onClick={toggleTheme}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative ${trackStyles} rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] preserve-3d group ${
          isDark
            ? 'bg-[#121212] border-2 border-[#2A2A2A] shadow-[2.5px_2.5px_0px_0px_#CD0000]'
            : 'bg-[#EFEDE6] border-2 border-[#000000] shadow-[2.5px_2.5px_0px_0px_#000000]'
        } hover:-translate-y-0.5 hover:shadow-[3.5px_3.5px_0px_0px_#CD0000] active:translate-y-0 active:shadow-[1px_1px_0px_0px_#000000]`}
        style={{
          transform: isHovered
            ? `perspective(300px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-2px)`
            : 'perspective(300px) rotateX(0deg) rotateY(0deg)',
          transition: 'transform 0.15s ease-out, box-shadow 0.25s ease, background-color 0.3s ease, border-color 0.3s ease',
        }}
      >
        {/* Track inner beveled shadow */}
        <div 
          className="absolute inset-0 rounded-full pointer-events-none transition-colors duration-300"
          style={{
            boxShadow: isDark
              ? 'inset 0 2px 4px rgba(0,0,0,0.8), inset 0 -1px 2px rgba(255,255,255,0.05)'
              : 'inset 0 2px 4px rgba(0,0,0,0.15), inset 0 -1px 2px rgba(255,255,255,0.6)',
          }}
        />

        {/* Ambient Track Icons */}
        <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
          <Sun
            className={`${iconSize} transition-all duration-300 ${
              isDark ? 'text-[#555555] opacity-50 scale-90' : 'text-[#CD0000] opacity-90 scale-100'
            }`}
          />
          <Moon
            className={`${iconSize} transition-all duration-300 ${
              isDark ? 'text-[#CD0000] opacity-100 scale-100' : 'text-[#888888] opacity-50 scale-90'
            }`}
          />
        </div>

        {/* 3D Tactile Sliding Thumb */}
        <div
          className={`relative ${thumbSize} rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex items-center justify-center ${translateOffset} ${
            isDark
              ? 'bg-[#000000] text-[#EFEDE6] border border-[#333333] shadow-[1px_1px_3px_rgba(0,0,0,0.8)]'
              : 'bg-[#FFFFFF] text-[#000000] border border-[#000000]/60 shadow-[1px_1px_3px_rgba(0,0,0,0.25)]'
          }`}
          style={{
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Subtle Cherry accent dot on thumb */}
          <span 
            className={`absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
              isDark ? 'bg-[#CD0000]' : 'bg-[#CD0000]/80'
            }`} 
          />

          {/* Active Thumb Icon */}
          <span className="relative z-10 transition-transform duration-300">
            {isDark ? (
              <Moon className={`${iconSize} text-[#EFEDE6] stroke-[2.5]`} />
            ) : (
              <Sun className={`${iconSize} text-[#000000] stroke-[2.5]`} />
            )}
          </span>
        </div>
      </button>

      {/* Optional Label (e.g. for mobile menu or settings panel) */}
      {showLabel && (
        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#000000] dark:text-[#EFEDE6] transition-colors">
          {isDark ? 'Dark Mode' : 'Light Mode'}
        </span>
      )}
    </div>
  );
};
