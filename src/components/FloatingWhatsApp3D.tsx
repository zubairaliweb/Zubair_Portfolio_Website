import React, { useState, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '../data/contactInfo';

export const FloatingWhatsApp3D: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLAnchorElement>(null);

  // Verified WhatsApp URL with international phone number without spaces or symbols
  const whatsappUrl = CONTACT_INFO.whatsappUrl;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const normX = Math.max(-1, Math.min(1, (x - centerX) / centerX));
    const normY = Math.max(-1, Math.min(1, (y - centerY) / centerY));

    setRotate({
      x: Math.round(-normY * 10),
      y: Math.round(normX * 10),
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const showTooltip = isHovered || isFocused;

  return (
    <aside
      aria-label="Direct WhatsApp contact widget"
      className="fixed z-50 flex items-center select-none pointer-events-none"
      style={{
        bottom: 'max(24px, env(safe-area-inset-bottom, 24px))',
        right: 'max(24px, env(safe-area-inset-right, 24px))',
      }}
    >
      <div className="relative flex items-center pointer-events-auto">
        
        {/* =================================================================
            6. DESKTOP EXPANDED TOOLTIP / STATUS LABEL
           ================================================================= */}
        <div
          role="tooltip"
          id="whatsapp-tooltip"
          className={`hidden sm:flex items-center gap-2 mr-3 px-3.5 py-2 bg-[#000000] dark:bg-[#141414] text-[#EFEDE6] text-xs font-mono font-bold tracking-wider uppercase rounded-lg border border-[#000000] dark:border-[#333333] border-l-4 border-l-[#CD0000] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-200 whitespace-nowrap pointer-events-none ${
            showTooltip
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-3 pointer-events-none'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#25D366] animate-pulse" />
          <span>LET'S CHAT ON WHATSAPP</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-[#CD0000]" />

          {/* Caret pointing right towards WhatsApp button */}
          <div 
            aria-hidden="true"
            className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#000000] dark:bg-[#141414] rotate-45 border-r border-t border-[#000000] dark:border-[#333333]" 
          />
        </div>

        {/* =================================================================
            2 & 4. 3D TACTILE WHATSAPP FLOATING BUTTON
           ================================================================= */}
        <a
          ref={buttonRef}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Zubair Ali on WhatsApp"
          aria-describedby="whatsapp-tooltip"
          title="Chat directly on WhatsApp (+92 314 9601807)"
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="group relative flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 bg-gradient-to-b from-[#2ae06d] to-[#20ba5a] text-[#FFFFFF] rounded-2xl border-2 border-[#000000] dark:border-[#333333] cursor-pointer shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] hover:shadow-[5px_5px_0px_0px_#CD0000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000000] focus:outline-none focus-visible:ring-3 focus-visible:ring-[#CD0000] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EFEDE6] dark:focus-visible:ring-offset-[#000000] transition-shadow duration-200"
          style={{
            transform: `perspective(600px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateY(${isHovered ? -4 : 0}px)`,
            transformStyle: 'preserve-3d',
            transition: isHovered
              ? 'transform 0.12s ease-out, box-shadow 0.2s ease'
              : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.25s ease',
          }}
        >
          {/* Subtle 3D Top-Edge Specular Sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl pointer-events-none opacity-40 group-hover:opacity-75 transition-opacity duration-200"
            style={{
              background: 'radial-gradient(80px circle at 40% 25%, rgba(255,255,255,0.45) 0%, transparent 75%)',
            }}
          />

          {/* Crisp WhatsApp Vector Logo */}
          <div className="relative z-10 transform group-hover:scale-108 transition-transform duration-200 ease-out">
            <svg
              className="w-7 h-7 sm:w-8 sm:h-8 fill-current drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.3)]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.489.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
          </div>

          {/* ===============================================================
              5. SUBTLE CHERRY-RED ATTENTION INDICATOR
             =============================================================== */}
          <span 
            aria-hidden="true"
            className="absolute top-1.5 right-1.5 flex h-3 w-3 z-20 pointer-events-none"
          >
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#CD0000] border-2 border-[#EFEDE6] shadow-[0_1px_3px_rgba(0,0,0,0.3)]" />
          </span>
        </a>

      </div>
    </aside>
  );
};
