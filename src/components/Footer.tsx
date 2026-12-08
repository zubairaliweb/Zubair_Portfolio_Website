import React, { useState } from 'react';
import { 
  ArrowUp, ArrowUpRight, Github, Linkedin, Mail, Phone, 
  MapPin, Clock, ExternalLink, Sparkles, MessageSquare 
} from 'lucide-react';
import { SectionBackground } from './SectionBackground';
import { CONTACT_INFO } from '../data/contactInfo';
import { NAV_ITEMS } from '../data/navigation';
import { ThemeToggle3D } from './ThemeToggle3D';

export const Footer: React.FC = () => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ 
      top: 0, 
      behavior: prefersReducedMotion ? 'auto' : 'smooth' 
    });
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    setTilt({ x: Math.round(y), y: Math.round(x) });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer 
      id="site-footer"
      className="relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] text-[#000000] dark:text-[#EFEDE6] border-t-2 border-[#000000] dark:border-[#222222] pt-16 sm:pt-20 pb-12 transition-colors duration-300"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* 3D Animated Section Background */}
      <SectionBackground variant="footer" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =================================================================
            3. LARGE FOOTER CALL-TO-ACTION SECTION
           ================================================================= */}
        <div 
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          className="relative bg-[#FFFFFF] dark:bg-[#0E0E0E] border-2 border-[#000000] dark:border-[#262626] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[6px_6px_0px_0px_#000000] dark:shadow-[6px_6px_0px_0px_#CD0000] overflow-hidden transition-all duration-300"
        >
          {/* Subtle Ambient Cherry Accent Highlight */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#CD0000]/[0.06] blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              
              {/* Small Label with Pulsing Indicator */}
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000]/30 dark:border-[#333333] rounded-md shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-80"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD0000]"></span>
                </span>
                <span className="text-xs font-mono font-black tracking-wider text-[#000000] dark:text-[#EFEDE6] uppercase">
                  HAVE A PROJECT IN MIND?
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.05]">
                LET'S BUILD <br className="hidden sm:inline" />
                <span className="text-[#CD0000]">SOMETHING GREAT.</span>
              </h2>

              {/* Supporting Editorial Text */}
              <p className="text-sm sm:text-base text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium max-w-2xl leading-relaxed">
                "I'm always interested in creating meaningful web experiences and turning complex data into clear insights. Let's discuss your next project."
              </p>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center gap-4">
                {/* Primary CTA Button (Cherry Red) */}
                <a
                  href="#contact"
                  className="px-6 py-3.5 bg-[#CD0000] text-[#EFEDE6] font-mono text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl transition-all duration-200 border-2 border-[#000000] dark:border-[#CD0000] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#EFEDE6] hover:bg-[#000000] hover:shadow-[5px_5px_0px_0px_#CD0000] hover:-translate-y-0.5 flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000]"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </a>

                {/* Secondary CTA Button (Warm White / White with Black Border) */}
                <a
                  href="#projects"
                  className="px-6 py-3.5 bg-[#FFFFFF] dark:bg-[#161616] text-[#000000] dark:text-[#EFEDE6] font-mono text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl transition-all duration-200 border-2 border-[#000000] dark:border-[#333333] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] hover:-translate-y-0.5 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000]"
                >
                  <span>EXPLORE MY WORK</span>
                </a>
              </div>
            </div>

            {/* 10. OPTIONAL INTERACTIVE DETAIL: Interactive 3D Wireframe Monogram Widget */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div 
                className="relative w-48 h-48 sm:w-56 sm:h-56 p-4 flex items-center justify-center transition-transform duration-200 ease-out select-none"
                style={{
                  transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                }}
              >
                {/* Outer Rotating Wireframe Ring */}
                <div className="absolute inset-2 border border-[#000000]/30 rounded-full animate-[spin_24s_linear_infinite]" />
                {/* Middle Rotating Wireframe Ring (Reverse) */}
                <div className="absolute inset-6 border border-dashed border-[#CD0000]/60 rounded-full animate-[spin_18s_linear_infinite_reverse]" />
                {/* Inner Dashed Wireframe Ring */}
                <div className="absolute inset-10 border border-[#000000]/25 rounded-full" />

                {/* Central 3D Stylized Core */}
                <div className="relative w-20 h-20 bg-[#000000] border-2 border-[#000000] rounded-xl flex flex-col items-center justify-center shadow-[4px_4px_0px_0px_#CD0000] z-10 transition-transform duration-300 hover:scale-105 overflow-hidden">
                  {/* Subtle Layered Edge Lighting */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF]/15 via-transparent to-transparent pointer-events-none" />

                  <span className="font-mono font-black text-2xl text-[#EFEDE6] tracking-tighter z-10">
                    ZA
                  </span>
                  <span className="w-6 h-0.5 bg-[#CD0000] mt-1 rounded-full z-10" />

                  {/* Signature Cherry-Red Geometric Accent Point */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#CD0000] z-20" />
                </div>

                {/* Floating Orbit Points */}
                <div className="absolute top-4 right-10 w-2.5 h-2.5 rounded-full bg-[#CD0000] shadow-[0_0_8px_#CD0000] animate-pulse" />
                <div className="absolute bottom-6 left-8 w-2 h-2 rounded-full bg-[#000000]" />
              </div>
            </div>
          </div>
        </div>

        {/* =================================================================
            5. FOUR-COLUMN INFORMATION LAYOUT
           ================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 pt-16 pb-12 mt-12 border-t-2 border-[#000000] dark:border-[#222222]">
          
          {/* COLUMN 1 — PERSONAL BRAND */}
          <div className="space-y-4">
            <a 
              href="#home"
              className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] rounded-lg select-none inline-flex"
              aria-label="Zubair Ali — Return to top"
            >
              {/* 3D Geometric ZA Monogram matching Navbar */}
              <div className="relative w-10 h-10 bg-[#000000] border-2 border-[#000000] dark:border-[#333333] rounded-lg flex items-center justify-center transition-all duration-200 shadow-[2px_2px_0px_0px_#CD0000] group-hover:shadow-[3.5px_3.5px_0px_0px_#CD0000] group-hover:-translate-y-0.5 overflow-hidden">
                {/* Subtle Layered Edge Lighting */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF]/15 via-transparent to-transparent pointer-events-none" />

                {/* White ZA Lettering */}
                <span className="font-mono font-black text-xs sm:text-sm text-[#EFEDE6] tracking-wider z-10 transition-transform duration-200 group-hover:scale-105">
                  ZA
                </span>

                {/* Signature Cherry-Red Geometric Accent Point */}
                <span className="absolute bottom-0 right-0 w-2 h-2 bg-[#CD0000] z-20" />
              </div>

              <div>
                <h3 className="text-lg font-black uppercase tracking-tight text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors leading-none">
                  Zubair Ali
                </h3>
                <p className="text-[10px] font-mono font-bold text-[#CD0000] uppercase mt-1">
                  Computer Science Graduate
                </p>
              </div>
            </a>

            <p className="text-xs text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed max-w-sm">
              "Building modern web applications and transforming data into meaningful insights."
            </p>

            <div className="text-[11px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 font-semibold uppercase">
              Web Developer &amp; Data Analyst
            </div>

            {/* Availability Indicator */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/30 dark:border-[#333333] rounded-md text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000]">
                <span className="w-2 h-2 rounded-full bg-[#CD0000] animate-pulse"></span>
                <span>Available for Projects</span>
              </div>
            </div>
          </div>

          {/* COLUMN 2 — QUICK LINKS */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-4 border-b border-[#000000]/20 dark:border-[#222222] pb-2 flex items-center justify-between">
              <span>Quick Links</span>
              <span className="text-[10px] text-[#CD0000]">08 SECTIONS</span>
            </h4>
            <nav className="grid grid-cols-2 gap-2 text-xs font-mono font-bold" aria-label="Footer quick links">
              {NAV_ITEMS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="group flex items-center gap-1.5 py-1 text-[#000000]/80 dark:text-[#EFEDE6]/80 hover:text-[#CD0000] dark:hover:text-[#CD0000] transition-colors duration-200"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#000000]/30 dark:bg-[#EFEDE6]/30 group-hover:bg-[#CD0000] transition-colors"></span>
                  <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          {/* COLUMN 3 — EXPERTISE */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-4 border-b border-[#000000]/20 dark:border-[#222222] pb-2 flex items-center justify-between">
              <span>Core Expertise</span>
              <span className="text-[10px] text-[#CD0000]">SPECIALIZATION</span>
            </h4>
            <ul className="space-y-2 text-xs font-mono font-bold text-[#000000]/80 dark:text-[#EFEDE6]/80">
              {[
                { title: 'Web Development', target: '#services' },
                { title: 'React.js Development', target: '#skills' },
                { title: 'Responsive UI Development', target: '#services' },
                { title: 'Data Analysis', target: '#analytics' },
                { title: 'Excel & Power BI Dashboards', target: '#analytics' },
                { title: 'SQL & Python', target: '#skills' },
              ].map((exp, idx) => (
                <li key={idx}>
                  <a
                    href={exp.target}
                    className="group flex items-center justify-between py-0.5 hover:text-[#CD0000] transition-colors"
                  >
                    <span>{exp.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-[#CD0000]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4 — CONNECT WITH ME */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-4 border-b border-[#000000]/20 dark:border-[#222222] pb-2 flex items-center justify-between">
              <span>Connect With Me</span>
              <span className="text-[10px] text-[#CD0000]">DIRECT</span>
            </h4>
            <div className="space-y-2 font-mono text-xs font-bold">
              <a
                href={CONTACT_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/25 dark:border-[#2A2A2A] rounded hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                aria-label="GitHub Profile (opens in new tab)"
              >
                <span className="flex items-center gap-2">
                  <Github className="w-4 h-4 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] transition-colors" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={CONTACT_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/25 dark:border-[#2A2A2A] rounded hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                aria-label="LinkedIn Profile (opens in new tab)"
              >
                <span className="flex items-center gap-2">
                  <Linkedin className="w-4 h-4 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] transition-colors" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={CONTACT_INFO.socialLinks.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/25 dark:border-[#2A2A2A] rounded hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                aria-label="Fiverr Freelance Profile (opens in new tab)"
              >
                <span className="flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] transition-colors" />
                  <span>Fiverr Services</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-2 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/25 dark:border-[#2A2A2A] rounded hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                aria-label="Chat on WhatsApp (opens in new tab)"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#CD0000]" />
                  <span>WhatsApp Chat</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group flex items-center justify-between p-2 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/25 dark:border-[#2A2A2A] rounded hover:border-[#000000] dark:hover:border-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-all duration-200 shadow-[1.5px_1.5px_0px_0px_#000000] dark:shadow-[1.5px_1.5px_0px_0px_#CD0000]"
                aria-label="Send Email to Zubair Ali"
              >
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#CD0000]" />
                  <span>Email Directly</span>
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#CD0000] dark:group-hover:text-[#EFEDE6] group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* =================================================================
            8. CONTACT INFORMATION STRIP
           ================================================================= */}
        <div className="bg-[#FFFFFF] dark:bg-[#0E0E0E] border-2 border-[#000000] dark:border-[#222222] rounded-xl p-4 sm:p-5 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono font-bold">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6 text-[#000000]/80 dark:text-[#EFEDE6]/80">
            {/* Location */}
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#CD0000] shrink-0" />
              <span>Location: {CONTACT_INFO.location}</span>
            </div>

            <span className="hidden sm:inline text-[#CD0000] font-black">/</span>

            {/* Email */}
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2 text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] transition-colors"
              title="Click to compose email"
            >
              <Mail className="w-4 h-4 text-[#CD0000] shrink-0" />
              <span className="underline decoration-[#CD0000]/40 hover:decoration-[#CD0000]">
                {CONTACT_INFO.email}
              </span>
            </a>

            <span className="hidden sm:inline text-[#CD0000] font-black">/</span>

            {/* Direct Phone/WhatsApp */}
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#CD0000] shrink-0" />
              <span>Direct: {CONTACT_INFO.phone}</span>
            </div>
          </div>

          {/* SLA / Response */}
          <div className="flex items-center gap-2 text-[11px] text-[#000000]/70 dark:text-[#EFEDE6]/70 shrink-0">
            <Clock className="w-3.5 h-3.5 text-[#CD0000]" />
            <span>Response Time: {CONTACT_INFO.responseSLA}</span>
          </div>
        </div>

        {/* =================================================================
            9. COPYRIGHT BAR & BACK TO TOP & THEME TOGGLE
           ================================================================= */}
        <div className="pt-8 mt-8 border-t-2 border-[#000000] dark:border-[#222222] flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70">
          {/* Left Side: Copyright Dynamic Year */}
          <div className="text-center md:text-left">
            <p className="font-bold text-[#000000] dark:text-[#EFEDE6]">
              © {currentYear} Zubair Ali. All rights reserved.
            </p>
          </div>

          {/* Center Line with Theme Toggle */}
          <div className="flex items-center gap-4 text-center text-[11px] text-[#000000]/60 dark:text-[#EFEDE6]/60">
            <span>Designed &amp; developed with React &amp; Three.js.</span>
            <span className="hidden sm:inline text-[#CD0000]">/</span>
            <div className="inline-flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase">Theme:</span>
              <ThemeToggle3D size="sm" />
            </div>
          </div>

          {/* Right Side: Back to Top */}
          <div>
            <button
              onClick={scrollToTop}
              className="px-4 py-2 bg-[#FFFFFF] dark:bg-[#141414] border-2 border-[#000000] dark:border-[#333333] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] text-[#000000] dark:text-[#EFEDE6] font-bold uppercase tracking-wider rounded-lg transition-all duration-200 flex items-center gap-2 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000]"
              aria-label="Scroll back to top of page"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-4 h-4 text-[#CD0000]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
