import React, { useState, useRef } from 'react';
import { 
  Code2, 
  Layers, 
  Database, 
  BarChart3, 
  GraduationCap, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Sparkles, 
  ArrowUpRight,
  User,
  Compass
} from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';
import profileImg from '../assets/images/profile_zubair_ali_1791465709629.jpg';

interface Capability {
  id: string;
  number: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  tags: string[];
}

export const AboutSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  // Desktop 3D interactive tilt for the portrait card
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const [portraitTilt, setPortraitTilt] = useState({ x: 0, y: 0 });
  const [isPortraitHovered, setIsPortraitHovered] = useState(false);

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current) return;
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (window.matchMedia('(hover: none)').matches) return;
    }

    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 7.5;
    const rotY = ((x - centerX) / centerX) * 7.5;

    setPortraitTilt({ x: rotX, y: rotY });
  };

  const handlePortraitMouseEnter = () => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) return;
    setIsPortraitHovered(true);
  };

  const handlePortraitMouseLeave = () => {
    setIsPortraitHovered(false);
    setPortraitTilt({ x: 0, y: 0 });
  };

  const capabilities: Capability[] = [
    {
      id: 'web-dev',
      number: '01',
      title: 'Modern Web Development',
      icon: <Code2 className="w-5 h-5" />,
      description: 'Build responsive, accessible interfaces and modern web applications using React.js, JavaScript, and Tailwind CSS.',
      tags: ['React.js', 'Tailwind CSS', 'JavaScript'],
    },
    {
      id: 'full-stack',
      number: '02',
      title: 'Full-Stack Development',
      icon: <Layers className="w-5 h-5" />,
      description: 'Develop structured application experiences with frontend components, Node.js, Express.js, and database integration where appropriate.',
      tags: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      id: 'data-sql',
      number: '03',
      title: 'Data Analysis & SQL',
      icon: <Database className="w-5 h-5" />,
      description: 'Clean, organize, query, and analyze data to uncover meaningful patterns and support better decisions.',
      tags: ['SQL Queries', 'Data Cleaning', 'Relational DB'],
    },
    {
      id: 'dashboards',
      number: '04',
      title: 'Interactive Dashboards',
      icon: <BarChart3 className="w-5 h-5" />,
      description: 'Transform data into clear reports and interactive dashboards using Excel, Power BI, SQL, and Python.',
      tags: ['Power BI', 'Microsoft Excel', 'Python'],
    },
  ];

  return (
    <section 
      id="about" 
      className="py-24 sm:py-28 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300 select-text"
      aria-label="About Zubair Ali"
    >
      {/* 3D Animated Section Background */}
      <SectionBackground variant="about" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =================================================================
            1. SECTION HEADER
           ================================================================= */}
        <div className="max-w-3xl mb-14 sm:mb-16">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EFEDE6] dark:bg-[#121212] border-[1.5px] border-[#000000] dark:border-[#2A2A2A] rounded-md text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase tracking-wider mb-4 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] transition-all duration-300">
            <span className="w-2 h-2 rounded-full bg-[#CD0000] animate-pulse" />
            <span>ABOUT ME · PROFILE &amp; SPECIALIZATION</span>
          </div>

          <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.05]">
            About Me
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed max-w-2xl">
            A dedicated Computer Science graduate combining disciplined frontend engineering, backend fundamentals, and practical data analytics.
          </p>
        </div>

        {/* =================================================================
            2. TWO-COLUMN BALANCED LAYOUT
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ===============================================================
              LEFT COLUMN (5 cols): 3D Portrait Card + Academic Credential Card
             =============================================================== */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* 3D Interactive Portrait Card */}
            <div
              ref={portraitCardRef}
              onMouseMove={handlePortraitMouseMove}
              onMouseEnter={handlePortraitMouseEnter}
              onMouseLeave={handlePortraitMouseLeave}
              style={{
                transform: isPortraitHovered
                  ? `perspective(1000px) rotateX(${portraitTilt.x.toFixed(2)}deg) rotateY(${portraitTilt.y.toFixed(2)}deg) translateY(-4px) translateZ(10px)`
                  : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0px)',
                transition: isPortraitHovered
                  ? 'transform 0.12s ease-out, box-shadow 0.25s ease'
                  : 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
              className="relative rounded-2xl bg-[#FFFFFF] dark:bg-[#0D0D0D] border-2 border-[#000000] dark:border-[#262626] p-4 sm:p-5 shadow-[4px_4px_0px_0px_#000000] dark:shadow-[4px_4px_0px_0px_#CD0000] hover:shadow-[6px_8px_0px_0px_#CD0000] dark:hover:shadow-[6px_8px_0px_0px_#CD0000] transition-all duration-300 group"
            >
              {/* Subtle Cherry-Red Accent Top Edge */}
              <div 
                className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-[#CD0000] to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
                aria-hidden="true" 
              />

              {/* High-Quality Original Portrait Frame */}
              <div className="relative aspect-[4/4.2] sm:aspect-[4/4] overflow-hidden rounded-xl border-[1.5px] border-[#000000] dark:border-[#262626] bg-[#111111] mb-4 shadow-inner group/photo">
                {!imgError ? (
                  <img
                    src={profileImg}
                    alt="Zubair Ali - Computer Science Graduate, Web Developer and Data Analyst"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top filter-none transition-transform duration-500 group-hover/photo:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#111111] text-[#EFEDE6]">
                    <span className="text-3xl font-black mb-2 text-[#CD0000]">ZA</span>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider">ZUBAIR ALI</span>
                    <span className="text-[10px] font-mono text-[#EFEDE6]/70 mt-1 uppercase">Computer Science Graduate</span>
                  </div>
                )}

                {/* Floating Technical Badge in Photo Corner */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#000000]/90 backdrop-blur-md text-[#EFEDE6] font-mono text-[10px] font-black uppercase tracking-wider rounded-md border border-[#CD0000]/70 flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#CD0000] pointer-events-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#CD0000] animate-ping" />
                  <span>ORIGINAL PORTRAIT</span>
                </div>

                {/* Floating Status Indicator in Bottom Photo Scrim */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#000000] via-[#000000]/80 to-transparent p-3 pt-8 text-[#EFEDE6] flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#CD0000] block">
                      PORTFOLIO IDENTITY
                    </span>
                    <h3 className="text-base sm:text-lg font-mono font-black uppercase tracking-tight text-[#EFEDE6] leading-none mt-0.5">
                      Zubair Ali
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#CD0000] text-[#EFEDE6] text-[9px] font-mono font-bold uppercase tracking-wider">
                    BSCS '26
                  </span>
                </div>
              </div>

              {/* Clean Identity Strip at Bottom of Card */}
              <div className="p-3 bg-[#EFEDE6] dark:bg-[#151515] rounded-xl border border-[#000000]/15 dark:border-[#2A2A2A] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#CD0000]" />
                    Role
                  </span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6] text-right">
                    Web Developer &amp; Data Analyst
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono pt-1.5 border-t border-[#000000]/10 dark:border-[#262626]">
                  <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#CD0000]" />
                    Location
                  </span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">
                    Swabi, Pakistan
                  </span>
                </div>
              </div>
            </div>

            {/* Academic Credentials Card */}
            <Card3D
              accent="cherry"
              maxTilt={3}
              lift={6}
              className="p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3 pb-4 mb-4 border-b border-[#000000]/15 dark:border-[#262626]">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-[#CD0000] rounded-xl flex items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6] group-hover:scale-105 group-hover:rotate-2 transition-transform duration-300">
                    <GraduationCap className="w-6 h-6 text-[#FFFFFF]" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-black text-[#CD0000] uppercase tracking-wider block">
                      ACADEMIC CREDENTIAL
                    </span>
                    <h4 className="text-base sm:text-lg font-black uppercase tracking-tight text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-250">
                      BS Computer Science
                    </h4>
                  </div>
                </div>

                {/* Distinct Cherry-Red Graduation Badge */}
                <div className="px-2.5 py-1 bg-[#CD0000] text-[#EFEDE6] font-mono text-[11px] font-black uppercase tracking-wider rounded-md shadow-[2px_2px_0px_0px_#000000] shrink-0">
                  Class of 2026
                </div>
              </div>

              {/* Institution Details */}
              <div className="space-y-2 text-xs font-mono">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold flex items-center gap-1.5 shrink-0">
                    <BookOpen className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6]" />
                    Institution:
                  </span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6] text-right">
                    Government Post Graduate College, Swabi
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#000000]/10 dark:border-[#262626]">
                  <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold flex items-center gap-1.5 shrink-0">
                    <Compass className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6]" />
                    Program Scope:
                  </span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">
                    4-Year Undergraduate Degree
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#000000]/10 dark:border-[#262626]">
                  <span className="text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold flex items-center gap-1.5 shrink-0">
                    <Calendar className="w-3.5 h-3.5 text-[#CD0000]" />
                    Timeline:
                  </span>
                  <span className="font-mono font-bold text-[#000000] dark:text-[#EFEDE6]">
                    2022 — 2026 (Final Year)
                  </span>
                </div>
              </div>
            </Card3D>

          </div>

          {/* ===============================================================
              RIGHT COLUMN (7 cols): Introduction, Statement, & 4 Capability Cards
             =============================================================== */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Core Statement & Philosophy Card */}
            <Card3D
              accent="cherry"
              maxTilt={2.5}
              lift={6}
              className="p-6 sm:p-8"
            >
              {/* Category Eyebrow */}
              <div className="inline-flex items-center gap-2 text-xs font-mono font-black tracking-wider text-[#CD0000] uppercase bg-[#CD0000]/10 px-3 py-1 rounded-md border border-[#CD0000]/25 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>Dual Discipline Synthesis</span>
              </div>

              {/* Main Editorial Statement Heading */}
              <h3 className="text-2xl sm:text-3xl xl:text-4xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.12]">
                Building with Code. <br className="hidden sm:inline" />
                <span className="text-[#CD0000] relative inline-block">
                  Thinking with Data.
                  <span className="absolute bottom-1 left-0 right-0 h-1.5 bg-[#CD0000]/20 -z-10" />
                </span>
              </h3>

              {/* Professional Statement Copy */}
              <p className="mt-4 text-base sm:text-lg text-[#000000]/85 dark:text-[#EFEDE6]/85 font-medium leading-relaxed">
                I'm Zubair Ali, a Computer Science graduate passionate about building modern web applications and transforming complex data into meaningful insights. I combine frontend development, backend fundamentals, and data analytics to create practical, responsive, and user-focused digital solutions.
              </p>

              {/* Core Strengths Strip */}
              <div className="mt-6 pt-5 border-t border-[#000000]/15 dark:border-[#262626] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                <div className="p-3 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg">
                  <span className="text-[#CD0000] font-black uppercase block text-[10px]">01. FRONTEND</span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">React.js &amp; Tailwind</span>
                </div>
                <div className="p-3 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg">
                  <span className="text-[#CD0000] font-black uppercase block text-[10px]">02. BACKEND</span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">Node &amp; Express APIs</span>
                </div>
                <div className="p-3 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/10 dark:border-[#2A2A2A] rounded-lg">
                  <span className="text-[#CD0000] font-black uppercase block text-[10px]">03. ANALYTICS</span>
                  <span className="font-bold text-[#000000] dark:text-[#EFEDE6]">SQL, Power BI &amp; Excel</span>
                </div>
              </div>
            </Card3D>

            {/* 4 Interactive 3D Capability Cards (2x2 Grid) */}
            <div>
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider">
                  Core Technical Capabilities
                </span>
                <span className="text-[10px] font-mono font-bold text-[#CD0000] uppercase">
                  4 Disciplines
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map((cap) => (
                  <Card3D
                    key={cap.id}
                    accent="cherry"
                    lift={6}
                    maxTilt={4}
                    className="p-5 flex flex-col justify-between h-full group/cap"
                  >
                    <div>
                      {/* Top Row: Icon & Number */}
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-10 h-10 rounded-lg bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] flex items-center justify-center text-[#000000] dark:text-[#EFEDE6] group-hover/cap:bg-[#CD0000] group-hover/cap:border-[#CD0000] group-hover/cap:text-[#FFFFFF] transition-all duration-300 shadow-sm">
                          {cap.icon}
                        </div>
                        <span className="text-xs font-mono font-black text-[#CD0000]">
                          {cap.number}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-base font-black uppercase text-[#000000] dark:text-[#EFEDE6] group-hover/cap:text-[#CD0000] tracking-tight transition-colors duration-250">
                        {cap.title}
                      </h4>

                      {/* Description */}
                      <p className="mt-2 text-xs text-[#000000]/80 dark:text-[#EFEDE6]/80 leading-relaxed font-medium">
                        {cap.description}
                      </p>
                    </div>

                    {/* Bottom Tags */}
                    <div className="mt-4 pt-3 border-t border-[#000000]/10 dark:border-[#262626] flex flex-wrap gap-1.5">
                      {cap.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/15 dark:border-[#2A2A2A] rounded text-[10px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase group-hover/cap:border-[#CD0000]/40 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card3D>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
