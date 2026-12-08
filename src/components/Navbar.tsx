import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';
import { NAV_ITEMS } from '../data/navigation';
import { ThemeToggle3D } from './ThemeToggle3D';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [logoTilt, setLogoTilt] = useState({ x: 0, y: 0 });
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 25);

      // Handle top of page
      if (window.scrollY < 120) {
        setActiveSection('home');
        return;
      }

      // Handle bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        return;
      }

      // Track sections in viewport
      const sections = ['home', 'about', 'skills', 'services', 'projects', 'analytics', 'journey', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Subtle 3D perspective tilt on logo hover
  const handleLogoMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setLogoTilt({ x: Math.round(y), y: Math.round(x) });
  };

  const handleLogoMouseLeave = () => {
    setLogoTilt({ x: 0, y: 0 });
  };

  const navLinks = NAV_ITEMS;

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#EFEDE6]/95 dark:bg-[#000000]/95 backdrop-blur-md border-b-2 border-[#000000] dark:border-[#222222] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.6)]'
          : 'py-4.5 bg-[#EFEDE6]/80 dark:bg-[#000000]/80 backdrop-blur-sm border-b border-[#000000]/10 dark:border-[#262626]'
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* ===============================================================
              3 & 4. DISTINCTIVE ZA 3D LOGO & PERSONAL WORDMARK
             =============================================================== */}
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] rounded-lg p-1 select-none"
            aria-label="Zubair Ali — Home"
          >
            {/* 3D Geometric ZA Monogram Container */}
            <div 
              onMouseMove={handleLogoMouseMove}
              onMouseLeave={handleLogoMouseLeave}
              className="relative w-9.5 h-9.5 sm:w-10 sm:h-10 bg-[#000000] border-2 border-[#000000] dark:border-[#333333] rounded-lg flex items-center justify-center transition-all duration-200 shadow-[2px_2px_0px_0px_#CD0000] group-hover:shadow-[3.5px_3.5px_0px_0px_#CD0000] group-hover:-translate-y-0.5 overflow-hidden"
              style={{
                transform: `perspective(400px) rotateX(${logoTilt.x}deg) rotateY(${logoTilt.y}deg)`,
              }}
            >
              {/* Subtle Layered Edge Lighting */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF]/15 via-transparent to-transparent pointer-events-none" />

              {/* White ZA Lettering */}
              <span className="font-mono font-black text-xs sm:text-sm text-[#EFEDE6] tracking-wider z-10 transition-transform duration-200 group-hover:scale-105">
                ZA
              </span>

              {/* Signature Cherry-Red Geometric Accent Point */}
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-[#CD0000] z-20" />
            </div>

            {/* Wordmark Hierarchy */}
            <div className="flex flex-col text-left">
              <span className="text-sm sm:text-base font-black tracking-tight text-[#000000] dark:text-[#EFEDE6] uppercase group-hover:text-[#CD0000] transition-colors duration-200 leading-none">
                ZUBAIR ALI
              </span>
              <span className="text-[10px] font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 tracking-widest uppercase mt-0.5">
                DEV &amp; DATA
              </span>
            </div>
          </a>

          {/* ===============================================================
              5. DESKTOP NAVIGATION LINKS
             =============================================================== */}
          <nav 
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6]"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`transition-all duration-200 whitespace-nowrap py-1 relative group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#CD0000] ${
                    isActive
                      ? 'text-[#CD0000] font-black'
                      : 'text-[#000000] dark:text-[#EFEDE6]/80 hover:text-[#CD0000] dark:hover:text-[#CD0000]'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{link.label}</span>

                  {/* Active & Hover Animated Underline Indicator */}
                  {isActive ? (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#CD0000] rounded-full animate-fadeIn" />
                  ) : (
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#CD0000]/50 group-hover:w-full transition-all duration-200 rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* ===============================================================
              6, 7 & 8. ACTION BUTTONS & 3D THEME TOGGLE
             =============================================================== */}
          <div className="hidden sm:flex items-center gap-3">
            {/* 3D Dark/Light Mode Toggle Button */}
            <ThemeToggle3D size="sm" />

            {/* Resume Button */}
            <button
              onClick={onOpenResume}
              className="h-9 px-4 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#FFFFFF] dark:bg-[#121212] border-2 border-[#000000] dark:border-[#333333] rounded-lg transition-all duration-200 whitespace-nowrap cursor-pointer shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] hover:-translate-y-0.5 hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] flex items-center gap-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000]"
              aria-label="Open Digital Resume and CV modal"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Primary Let's Talk CTA */}
            <a
              href="#contact"
              className="h-9 px-4.5 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] border-2 border-[#000000] dark:border-[#CD0000] rounded-lg transition-all duration-200 whitespace-nowrap flex items-center gap-1.5 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6] hover:shadow-[3.5px_3.5px_0px_0px_#CD0000] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] group"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </a>
          </div>

          {/* ===============================================================
              MOBILE BAR (Toggle + Drawer button)
             =============================================================== */}
          <div className="flex sm:hidden items-center gap-2">
            <ThemeToggle3D size="sm" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] border border-[#000000]/20 dark:border-[#333333] rounded-md bg-[#FFFFFF] dark:bg-[#121212] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] cursor-pointer shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#CD0000]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Tablet/Large Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="hidden sm:inline-flex lg:hidden p-2 text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] border border-[#000000]/20 dark:border-[#333333] rounded-md bg-[#FFFFFF] dark:bg-[#121212] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] cursor-pointer shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#CD0000]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ===============================================================
          10. RESPONSIVE MOBILE NAVIGATION DRAWER
         =============================================================== */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden bg-[#EFEDE6] dark:bg-[#0A0A0A] border-b-2 border-[#000000] dark:border-[#2A2A2A] px-5 pt-3 pb-6 shadow-[0_12px_30px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_30px_rgba(0,0,0,0.7)] animate-fadeIn"
          role="region"
          aria-label="Mobile navigation panel"
        >
          {/* Mobile Theme Switcher Banner */}
          <div className="py-2.5 px-3 mb-3 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/20 dark:border-[#333333] rounded-lg flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6]">
              Theme Interface
            </span>
            <ThemeToggle3D size="sm" showLabel />
          </div>

          <div className="flex flex-col space-y-2.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`py-2 text-xs font-mono font-bold uppercase tracking-wider border-b border-[#000000]/10 dark:border-[#222222] flex items-center justify-between transition-colors ${
                    isActive
                      ? 'text-[#CD0000] font-black'
                      : 'text-[#000000] dark:text-[#EFEDE6]/80 hover:text-[#CD0000] dark:hover:text-[#CD0000]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#CD0000]" />
                  )}
                </a>
              );
            })}

            {/* Mobile Actions */}
            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full text-center py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#FFFFFF] dark:bg-[#161616] border-2 border-[#000000] dark:border-[#333333] rounded-lg shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] cursor-pointer flex items-center justify-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5 text-[#CD0000]" />
                <span>View Resume / CV</span>
              </button>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] border-2 border-[#000000] dark:border-[#CD0000] rounded-lg shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center gap-1.5"
              >
                <span>Let's Talk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
