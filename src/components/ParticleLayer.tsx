import React, { useMemo } from 'react';

interface ParticleLayerProps {
  count?: number;
  variant?: 'light' | 'dark';
  className?: string;
}

export const ParticleLayer: React.FC<ParticleLayerProps> = ({
  count = 20,
  variant = 'light',
  className = '',
}) => {
  // Generate random deterministic particle positions and animations
  const particles = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const isCherry = i % 4 === 0;
      const size = isCherry ? (i % 2 === 0 ? 3 : 2) : (i % 3 === 0 ? 2.5 : 1.5);
      const top = (i * 29 + 13) % 95;
      const left = (i * 37 + 19) % 95;
      const duration = 10 + (i % 8) * 2;
      const delay = (i % 5) * 1.5;
      const opacity = variant === 'dark' 
        ? (isCherry ? 0.65 : 0.35) 
        : (isCherry ? 0.55 : 0.25);
      const color = isCherry 
        ? '#CD0000' 
        : variant === 'dark' 
          ? '#EFEDE6' 
          : '#000000';

      return { id: i, size, top, left, duration, delay, opacity, color };
    });
  }, [count, variant]);

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            top: `${p.top}%`,
            left: `${p.left}%`,
            backgroundColor: p.color,
            opacity: p.opacity,
            animation: `floatParticle ${p.duration}s ease-in-out infinite alternate`,
            animationDelay: `${p.delay}s`,
            boxShadow: p.color === '#CD0000' ? '0 0 6px rgba(205, 0, 0, 0.4)' : 'none',
          }}
        />
      ))}
    </div>
  );
};
