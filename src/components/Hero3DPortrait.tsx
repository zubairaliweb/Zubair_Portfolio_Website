import React, { useState, useRef } from 'react';
import { Hero3DCanvas } from './Hero3DCanvas';
import profileImg from '../assets/images/profile_zubair_ali_1791465709629.jpg';
import { Sparkles, Terminal, BarChart3, Database } from 'lucide-react';

export const Hero3DPortrait: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const w = rect.width || 1;
    const h = rect.height || 1;
    const x = (e.clientX - rect.left) / w - 0.5;
    const y = (e.clientY - rect.top) / h - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setMousePos({ x: 0, y: 0 });
  };

  const tiltX = mousePos.y * -12;
  const tiltY = mousePos.x * 14;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[530px] aspect-[4/5] sm:aspect-square flex items-center justify-center select-none mx-auto"
    >
      {/* 3D WebGL Canvas Ambient Atmosphere Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-90">
        <Hero3DCanvas />
      </div>

      {/* Ambient Cherry Red Glow Halo on hover */}
      <div 
        className="absolute inset-10 -z-1 rounded-3xl bg-[#CD0000]/10 blur-3xl transition-opacity duration-500 pointer-events-none"
        style={{
          opacity: isHovering ? 0.8 : 0.3,
          transform: `scale(${isHovering ? 1.1 : 0.95})`,
        }}
      />

      {/* Floating Editorial 3D Photo Card with Interactive Depth */}
      <div
        style={{
          transform: `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateZ(${isHovering ? 20 : 0}px)`,
          transition: isHovering ? 'transform 0.12s ease-out' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`relative z-10 w-[82%] sm:w-[76%] bg-[#FFFFFF] dark:bg-[#0D0D0D] rounded-2xl border-[1.5px] transition-all duration-300 p-3.5 sm:p-4 group ${
          isHovering 
            ? 'border-[#CD0000] shadow-[0_22px_45px_rgba(205,0,0,0.18),7px_10px_0px_0px_#000000] dark:shadow-[0_22px_45px_rgba(205,0,0,0.3),7px_10px_0px_0px_#CD0000]' 
            : 'border-[#000000] dark:border-[#262626] shadow-[0_12px_32px_rgba(0,0,0,0.08),5px_7px_0px_0px_#000000] dark:shadow-[0_12px_32px_rgba(0,0,0,0.6),5px_7px_0px_0px_#CD0000]'
        }`}
      >
        {/* Subtle dynamic light sheen */}
        <div 
          className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 overflow-hidden"
          style={{ opacity: isHovering ? 0.15 : 0 }}
        >
          <div 
            className="w-[180%] h-full bg-gradient-to-r from-transparent via-[#CD0000]/30 to-transparent transform -skew-x-25 transition-transform duration-700"
            style={{
              transform: `translateX(${(mousePos.x + 0.5) * 80}%) skewX(-25deg)`,
            }}
          />
        </div>

        {/* Editorial Top Rule Bar with Color Animation */}
        <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#000000]/15 dark:border-[#262626] text-[10px] font-mono font-bold tracking-wider text-[#000000] dark:text-[#EFEDE6] uppercase">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#CD0000] group-hover:scale-125 transition-transform duration-300" />
            <span className="text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300">
              ORIGINAL PORTRAIT // 2026
            </span>
          </div>
          <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000]/20 dark:border-[#333333] group-hover:border-[#CD0000]/40 transition-colors">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-80" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#CD0000]" />
            </span>
            <span className="text-[9px] font-mono text-[#000000] dark:text-[#EFEDE6] font-black tracking-widest">LIVE</span>
          </span>
        </div>

        {/* Authentic Original Color Portrait Container (NO GRAYSCALE - PURE CRISP ORIGINAL IMAGE) */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl border-[1.5px] border-[#000000] dark:border-[#262626] bg-[#111111] shadow-inner group/photo">
          {!imgError ? (
            <img
              src={profileImg}
              alt="Zubair Ali - Computer Science Graduate, Web Developer and Data Analyst"
              onError={() => setImgError(true)}
              id="hero-portrait-img"
              className="w-full h-full object-cover object-top filter-none transition-transform duration-500 group-hover/photo:scale-105"
              style={{
                transform: `scale(1.02) translate3d(${mousePos.x * -7}px, ${mousePos.y * -7}px, 0)`,
              }}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#111111] text-[#EFEDE6]">
              <span className="text-3xl font-black mb-2 text-[#CD0000]">ZA</span>
              <span className="text-xs font-mono font-bold uppercase tracking-wider">ZUBAIR ALI</span>
              <span className="text-[10px] font-mono text-[#EFEDE6]/70 mt-1 uppercase">Computer Science Graduate</span>
            </div>
          )}

          {/* Interactive Red Corner Light Accent */}
          <div className="absolute top-2 left-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#000000]/80 backdrop-blur-sm border border-[#CD0000]/50 text-[#EFEDE6] text-[9px] font-mono font-bold">
              <Sparkles className="w-3 h-3 text-[#CD0000] animate-spin" />
              VERIFIED
            </span>
          </div>

          {/* Contrast Corner Badge with Rich Color Animations */}
          <div className="absolute bottom-0 inset-x-0 bg-[#000000]/95 backdrop-blur-md text-[#EFEDE6] p-3 flex items-center justify-between border-t border-[#000000] transition-colors group-hover:bg-[#000000]">
            <div>
              <p className="text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300 flex items-center gap-1.5">
                <span>Zubair Ali</span>
              </p>
              <p className="text-[10px] font-mono text-[#EFEDE6]/80 uppercase font-medium mt-0.5">
                Web Dev &amp; Data Analyst
              </p>
            </div>
            <div className="text-[10px] font-mono font-black px-2.5 py-1 bg-[#CD0000] text-[#EFEDE6] rounded shadow-[2px_2px_0px_0px_#000000] group-hover:scale-105 transition-transform duration-300">
              BS CS
            </div>
          </div>
        </div>

        {/* Editorial Bottom Meta with Color Reaction */}
        <div className="pt-3 flex items-center justify-between text-[10px] font-mono text-[#000000]/80 dark:text-[#EFEDE6]/80">
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#000000] dark:bg-[#EFEDE6]" />
            <span>SWABI, PK</span>
          </span>
          <span className="text-[#CD0000] font-black group-hover:underline underline-offset-2">
            CLASS OF 2026
          </span>
        </div>

        {/* 3D Floating Interactive Badges with Color Animation */}
        <div
          style={{
            transform: `translate3d(${mousePos.x * 22}px, ${mousePos.y * 22}px, 30px)`,
          }}
          className="absolute -top-3.5 -right-3.5 px-3 py-1.5 bg-[#000000] text-[#EFEDE6] text-[10px] font-mono font-black uppercase tracking-wider border border-[#000000] dark:border-[#333333] rounded-lg shadow-[3px_3px_0px_0px_#CD0000] hover:bg-[#CD0000] hover:text-[#EFEDE6] hover:shadow-[3px_3px_0px_0px_#000000] transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
        >
          <Terminal className="w-3 h-3 text-[#CD0000] group-hover:text-[#EFEDE6]" />
          <span>REACT.JS</span>
        </div>

        <div
          style={{
            transform: `translate3d(${mousePos.x * -20}px, ${mousePos.y * -20}px, 25px)`,
          }}
          className="absolute top-1/3 -left-6 px-3 py-1.5 bg-[#EFEDE6] dark:bg-[#141414] text-[#000000] dark:text-[#EFEDE6] text-[10px] font-mono font-black uppercase tracking-wider border-[1.5px] border-[#000000] dark:border-[#333333] rounded-lg shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:border-[#CD0000] hover:text-[#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
        >
          <BarChart3 className="w-3 h-3 text-[#CD0000]" />
          <span>POWER BI · SQL</span>
        </div>

        <div
          style={{
            transform: `translate3d(${mousePos.x * 18}px, ${mousePos.y * -16}px, 28px)`,
          }}
          className="absolute -bottom-3.5 -right-3 px-3 py-1.5 bg-[#CD0000] text-[#EFEDE6] text-[10px] font-mono font-black uppercase tracking-wider border border-[#000000] rounded-lg shadow-[3px_3px_0px_0px_#000000] hover:bg-[#000000] hover:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
        >
          <Database className="w-3 h-3 text-[#EFEDE6]" />
          <span>PYTHON · EXCEL</span>
        </div>
      </div>
    </div>
  );
};
