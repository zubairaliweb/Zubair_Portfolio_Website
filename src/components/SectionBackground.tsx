import React from 'react';
import { FloatingGeometry } from './FloatingGeometry';
import { ParticleLayer } from './ParticleLayer';
import { useTheme } from '../context/ThemeContext';

export type SectionBackgroundVariant =
  | 'hero'
  | 'about'
  | 'skills'
  | 'services'
  | 'projects'
  | 'data'
  | 'journey'
  | 'why-me'
  | 'process'
  | 'contact'
  | 'footer'
  | 'default';

interface SectionBackgroundProps {
  variant?: SectionBackgroundVariant;
  className?: string;
}

export const SectionBackground: React.FC<SectionBackgroundProps> = ({
  variant = 'default',
  className = '',
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      className={`absolute inset-0 pointer-events-none overflow-hidden z-0 select-none ${className}`}
      aria-hidden="true"
    >
      {/* 1. Subtle Editorial Geometric Grid / Perspective Guides */}
      <div 
        className="absolute inset-0 opacity-[0.035] dark:opacity-[0.065]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '54px 54px',
        }}
      />

      {/* 2. Soft Ambient Lighting Halos (Strict Warm White / Black / Cherry Red) */}
      {variant === 'hero' && (
        <>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#CD0000]/[0.04] blur-3xl" />
          <div className="absolute bottom-1/3 left-10 w-80 h-80 rounded-full bg-[#000000]/[0.025] blur-3xl" />
        </>
      )}

      {variant === 'about' && (
        <>
          <div className="absolute top-12 left-1/4 w-80 h-80 rounded-full bg-[#CD0000]/[0.03] blur-3xl" />
          <div className="absolute bottom-10 right-12 w-96 h-96 rounded-full bg-[#000000]/[0.03] blur-3xl" />
        </>
      )}

      {variant === 'skills' && (
        <>
          <div className="absolute top-20 right-10 w-96 h-96 rounded-full bg-[#CD0000]/[0.035] blur-3xl" />
          <div className="absolute bottom-20 left-10 w-80 h-80 rounded-full bg-[#000000]/[0.025] blur-3xl" />
        </>
      )}

      {variant === 'services' && (
        <>
          <div className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-[#CD0000]/[0.03] blur-3xl" />
          <div className="absolute bottom-10 right-20 w-72 h-72 rounded-full bg-[#000000]/[0.03] blur-3xl" />
        </>
      )}

      {variant === 'projects' && (
        <>
          <div className="absolute top-16 right-1/4 w-[28rem] h-[28rem] rounded-full bg-[#CD0000]/[0.035] blur-3xl" />
          <div className="absolute bottom-16 left-1/4 w-80 h-80 rounded-full bg-[#000000]/[0.03] blur-3xl" />
        </>
      )}

      {variant === 'data' && (
        <>
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[32rem] h-[32rem] rounded-full bg-[#CD0000]/[0.04] blur-3xl" />
          <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#000000]/[0.03] blur-3xl" />
        </>
      )}

      {variant === 'journey' && (
        <>
          <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-[#CD0000]/[0.035] blur-3xl" />
          <div className="absolute bottom-1/4 right-10 w-80 h-80 rounded-full bg-[#000000]/[0.03] blur-3xl" />
        </>
      )}

      {variant === 'contact' && (
        <>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#CD0000]/[0.035] blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/3 left-10 w-80 h-80 rounded-full bg-[#000000]/[0.025] blur-3xl pointer-events-none" />
        </>
      )}

      {variant === 'footer' && (
        <div className="absolute inset-0 bg-radial from-[#CD0000]/[0.05] via-transparent to-transparent blur-2xl" />
      )}

      {/* 3. Tiny Shimmering Micro-Particles */}
      <ParticleLayer 
        count={isDark ? 16 : 14} 
        variant={isDark ? 'dark' : 'light'} 
      />

      {/* 4. Coordinated 3D Floating Geometry Accents Placed Discreetly in Margins */}
      {variant === 'hero' && (
        <>
          <div className="hidden lg:block absolute top-28 left-[3%] opacity-40">
            <FloatingGeometry type="octahedron" size={72} color="cherry" speed="slow" delay={0} />
          </div>
          <div className="hidden md:block absolute bottom-24 left-[5%] opacity-35">
            <FloatingGeometry type="concentric" size={80} color="black" speed="medium" delay={2} />
          </div>
          <div className="hidden lg:block absolute top-36 right-[2%] opacity-35">
            <FloatingGeometry type="cube" size={68} color="mixed" speed="slow" delay={1.5} />
          </div>
          <div className="hidden md:block absolute bottom-32 right-[4%] opacity-40">
            <FloatingGeometry type="ring" size={84} color="cherry" speed="medium" delay={3} />
          </div>
        </>
      )}

      {variant === 'about' && (
        <>
          <div className="hidden lg:block absolute top-20 right-[4%] opacity-35">
            <FloatingGeometry type="cube" size={80} color="mixed" speed="slow" delay={1} />
          </div>
          <div className="hidden md:block absolute bottom-20 left-[3%] opacity-35">
            <FloatingGeometry type="ring" size={74} color="black" speed="medium" delay={3} />
          </div>
          <div className="hidden lg:block absolute top-1/2 right-[2%] opacity-30">
            <FloatingGeometry type="octahedron" size={60} color="cherry" speed="slow" delay={2} />
          </div>
        </>
      )}

      {variant === 'skills' && (
        <>
          <div className="hidden lg:block absolute top-16 left-[2%] opacity-40">
            <FloatingGeometry type="bracket" size={70} color="mixed" speed="slow" delay={0.5} />
          </div>
          <div className="hidden md:block absolute top-28 right-[3%] opacity-35">
            <FloatingGeometry type="matrix" size={76} color="black" speed="medium" delay={2.5} />
          </div>
          <div className="hidden lg:block absolute bottom-20 left-[4%] opacity-35">
            <FloatingGeometry type="cube" size={64} color="cherry" speed="slow" delay={1.5} />
          </div>
          <div className="hidden md:block absolute bottom-28 right-[2%] opacity-40">
            <FloatingGeometry type="bracket" size={68} color="black" speed="slow" delay={3.5} />
          </div>
        </>
      )}

      {variant === 'services' && (
        <>
          <div className="hidden lg:block absolute top-24 left-[3%] opacity-35">
            <FloatingGeometry type="octahedron" size={74} color="cherry" speed="slow" delay={1} />
          </div>
          <div className="hidden md:block absolute top-1/2 right-[2%] opacity-35">
            <FloatingGeometry type="concentric" size={82} color="black" speed="medium" delay={2} />
          </div>
          <div className="hidden lg:block absolute bottom-20 left-[2%] opacity-35">
            <FloatingGeometry type="cube" size={64} color="mixed" speed="slow" delay={3} />
          </div>
        </>
      )}

      {variant === 'projects' && (
        <>
          <div className="hidden lg:block absolute top-20 right-[3%] opacity-40">
            <FloatingGeometry type="ring" size={88} color="cherry" speed="slow" delay={0.5} />
          </div>
          <div className="hidden md:block absolute top-1/3 left-[2%] opacity-35">
            <FloatingGeometry type="cube" size={72} color="black" speed="medium" delay={2} />
          </div>
          <div className="hidden lg:block absolute bottom-24 right-[2%] opacity-35">
            <FloatingGeometry type="octahedron" size={66} color="mixed" speed="slow" delay={3.5} />
          </div>
        </>
      )}

      {variant === 'data' && (
        <>
          <div className="hidden lg:block absolute top-20 left-[2%] opacity-40">
            <FloatingGeometry type="data-nodes" size={86} color="cherry" speed="slow" delay={0.8} />
          </div>
          <div className="hidden md:block absolute top-28 right-[3%] opacity-35">
            <FloatingGeometry type="matrix" size={76} color="black" speed="medium" delay={2.2} />
          </div>
          <div className="hidden lg:block absolute bottom-24 left-[3%] opacity-35">
            <FloatingGeometry type="data-nodes" size={78} color="mixed" speed="slow" delay={1.8} />
          </div>
          <div className="hidden md:block absolute bottom-28 right-[2%] opacity-40">
            <FloatingGeometry type="concentric" size={72} color="cherry" speed="slow" delay={3} />
          </div>
        </>
      )}

      {variant === 'journey' && (
        <>
          <div className="hidden lg:block absolute top-24 right-[3%] opacity-35">
            <FloatingGeometry type="octahedron" size={72} color="cherry" speed="slow" delay={1} />
          </div>
          <div className="hidden md:block absolute top-1/2 left-[2%] opacity-30">
            <FloatingGeometry type="ring" size={76} color="black" speed="medium" delay={2.5} />
          </div>
          <div className="hidden lg:block absolute bottom-20 right-[4%] opacity-35">
            <FloatingGeometry type="data-nodes" size={68} color="mixed" speed="slow" delay={3} />
          </div>
        </>
      )}

      {variant === 'why-me' && (
        <>
          <div className="hidden lg:block absolute top-20 left-[3%] opacity-35">
            <FloatingGeometry type="cube" size={66} color="mixed" speed="slow" delay={1.2} />
          </div>
          <div className="hidden md:block absolute bottom-16 right-[3%] opacity-35">
            <FloatingGeometry type="concentric" size={74} color="cherry" speed="medium" delay={2.4} />
          </div>
        </>
      )}

      {variant === 'process' && (
        <>
          <div className="hidden lg:block absolute top-20 right-[3%] opacity-35">
            <FloatingGeometry type="bracket" size={70} color="black" speed="slow" delay={0.8} />
          </div>
          <div className="hidden md:block absolute bottom-16 left-[3%] opacity-35">
            <FloatingGeometry type="matrix" size={72} color="cherry" speed="medium" delay={2} />
          </div>
        </>
      )}

      {variant === 'contact' && (
        <>
          <div className="hidden lg:block absolute top-20 left-[3%] opacity-40">
            <FloatingGeometry type="cube" size={78} color="black" speed="slow" delay={0.5} />
          </div>
          <div className="hidden md:block absolute top-36 right-[3%] opacity-40">
            <FloatingGeometry type="ring" size={84} color="cherry" speed="medium" delay={2} />
          </div>
          <div className="hidden lg:block absolute bottom-24 left-[4%] opacity-35">
            <FloatingGeometry type="octahedron" size={74} color="mixed" speed="slow" delay={3} />
          </div>
          <div className="hidden md:block absolute bottom-28 right-[3%] opacity-40">
            <FloatingGeometry type="concentric" size={76} color="cherry" speed="slow" delay={1.5} />
          </div>
        </>
      )}

      {variant === 'footer' && (
        <>
          <div className="hidden lg:block absolute top-12 left-[3%] opacity-40">
            <FloatingGeometry type="cube" size={68} color="black" speed="slow" delay={1} />
          </div>
          <div className="hidden md:block absolute top-16 right-[4%] opacity-45">
            <FloatingGeometry type="ring" size={72} color="cherry" speed="medium" delay={2.5} />
          </div>
          <div className="hidden lg:block absolute bottom-14 left-[5%] opacity-35">
            <FloatingGeometry type="matrix" size={60} color="cherry" speed="slow" delay={3} />
          </div>
          <div className="hidden md:block absolute bottom-12 right-[6%] opacity-40">
            <FloatingGeometry type="octahedron" size={64} color="black" speed="slow" delay={1.8} />
          </div>
        </>
      )}
    </div>
  );
};
