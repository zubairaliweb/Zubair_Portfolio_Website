import React, { useRef, useState } from 'react';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  accent?: 'cherry' | 'black';
  maxTilt?: number;
  lift?: number;
  interactive?: boolean;
}

export const Card3D: React.FC<Card3DProps> = ({
  children,
  className = '',
  onClick,
  accent = 'cherry',
  maxTilt = 4.5,
  lift = 8,
  interactive = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const normX = Math.max(-1, Math.min(1, (x - centerX) / centerX));
    const normY = Math.max(-1, Math.min(1, (y - centerY) / centerY));

    setRotate({
      x: -normY * maxTilt,
      y: normX * maxTilt,
    });
    setGlarePos({
      x: Math.round((x / rect.width) * 100),
      y: Math.round((y / rect.height) * 100),
    });
  };

  const handleMouseEnter = () => {
    if (!interactive) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const cardTransform = interactive
    ? `perspective(1000px) rotateX(${rotate.x.toFixed(2)}deg) rotateY(${rotate.y.toFixed(2)}deg) translateY(${isHovered ? -lift : 0}px) translateZ(${isHovered ? 4 : 0}px)`
    : 'none';

  const defaultShadowLight = '0 3px 8px rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.04), 3px 3px 0px 0px rgba(0,0,0,0.9)';
  const hoverShadowLight = accent === 'cherry'
    ? '0 16px 28px -6px rgba(0,0,0,0.16), 0 0 16px 1px rgba(205,0,0,0.18), 4px 7px 0px 0px #000000'
    : '0 16px 28px -6px rgba(0,0,0,0.22), 0 2px 8px rgba(0,0,0,0.1), 4px 7px 0px 0px #000000';

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: cardTransform,
        transition: isHovered
          ? 'transform 0.14s ease-out, box-shadow 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease'
          : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease',
        transformStyle: 'preserve-3d',
        willChange: 'transform, box-shadow',
      }}
      className={`relative group ${
        className.includes('bg-') ? '' : 'bg-[#FFFFFF] dark:bg-[#0D0D0D]'
      } text-[#000000] dark:text-[#EFEDE6] rounded-xl border-[1.5px] border-[#000000] dark:border-[#262626] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_6px_0px_0px_#000000] dark:hover:shadow-[4px_6px_0px_0px_#CD0000] overflow-hidden ${
        isHovered && accent === 'cherry' ? 'border-[#000000] dark:border-[#CD0000]' : 'border-[#000000] dark:border-[#262626]'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Subtle cherry-red ambient specular glow following cursor on hover */}
      {interactive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 rounded-xl"
          style={{
            opacity: isHovered ? 1 : 0,
            background: accent === 'cherry'
              ? `radial-gradient(400px circle at ${glarePos.x}% ${glarePos.y}%, rgba(205, 0, 0, 0.12) 0%, rgba(205, 0, 0, 0.03) 40%, transparent 80%)`
              : `radial-gradient(400px circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.06) 0%, transparent 70%)`,
          }}
        />
      )}

      {/* Top subtle surface bevel / inner border */}
      <div 
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-xl border border-white/60 dark:border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),inset_0_-1px_0_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
      />

      {/* Thin subtle top cherry highlight on hover */}
      {accent === 'cherry' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-[#CD0000] to-transparent transition-opacity duration-300 z-10"
          style={{ opacity: isHovered ? 0.9 : 0 }}
        />
      )}

      {/* Card Content container with 3D preservation */}
      <div className="relative z-10 w-full h-full flex flex-col justify-between text-[#000000] dark:text-[#EFEDE6]">
        {children}
      </div>
    </div>
  );
};
