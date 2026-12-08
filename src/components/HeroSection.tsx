import React from 'react';
import { Hero3DPortrait } from './Hero3DPortrait';
import { ArrowDown, FileText, ArrowUpRight, Code, BarChart, Sparkles, CheckCircle } from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-editorial-canvas bg-editorial-grid border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300"
    >
      {/* 3D Animated Section Background */}
      <SectionBackground variant="hero" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Status Stamp with Color Animation */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#EFEDE6] dark:bg-[#121212] border-[1.5px] border-[#000000] dark:border-[#2A2A2A] hover:border-[#CD0000] rounded-lg text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] tracking-wider uppercase shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-300 group cursor-default">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD0000]"></span>
              </span>
              <span className="group-hover:text-[#CD0000] transition-colors duration-300">
                AVAILABLE FOR FREELANCE &amp; EMPLOYMENT
              </span>
            </div>

            {/* Typography Hierarchy */}
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl xl:text-7xl font-black tracking-tight text-[#000000] dark:text-[#EFEDE6] leading-[1.04]">
                Hi, I'm <br className="hidden sm:inline" />
                <span className="text-[#000000] dark:text-[#EFEDE6] relative inline-block group">
                  Zubair Ali
                  <span className="absolute bottom-1 left-0 right-0 h-2 bg-[#CD0000]/25 group-hover:bg-[#CD0000] transition-colors duration-300 -z-10" />
                </span>
              </h1>

              <div className="pt-2 space-y-1">
                <p className="text-xl sm:text-2xl font-black tracking-tight text-[#000000] dark:text-[#EFEDE6]">
                  Computer Science Graduate
                </p>
                <div className="inline-flex items-center gap-2 text-lg sm:text-xl font-mono font-bold text-[#CD0000] tracking-tight uppercase">
                  <span>Web Developer &amp; Data Analyst</span>
                  <Sparkles className="w-4 h-4 animate-pulse text-[#CD0000]" />
                </div>
              </div>
            </div>

            {/* Short Professional Statement */}
            <p className="text-base sm:text-lg text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed max-w-xl font-medium border-l-2 border-[#CD0000] pl-4">
              I build modern web experiences and transform data into clear, meaningful insights through development, analysis, and interactive dashboards.
            </p>

            {/* 3 Interactive Highlight Mini Cards with Color Animations */}
            <div className="grid grid-cols-3 gap-3 pt-1">
              <Card3D accent="cherry" lift={5} maxTilt={3} className="p-3 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <Code className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300" />
                  <span className="text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">4+ YRS</span>
                </div>
                <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Coding Experience</p>
              </Card3D>

              <Card3D accent="cherry" lift={5} maxTilt={3} className="p-3 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart className="w-3.5 h-3.5 text-[#000000] dark:text-[#EFEDE6] group-hover:text-[#CD0000] transition-colors duration-300" />
                  <span className="text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">10+</span>
                </div>
                <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Web &amp; Data Projects</p>
              </Card3D>

              <Card3D accent="cherry" lift={5} maxTilt={3} className="p-3 text-left">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="w-3.5 h-3.5 text-[#CD0000]" />
                  <span className="text-sm font-mono font-black text-[#000000] dark:text-[#EFEDE6]">100%</span>
                </div>
                <p className="text-[10px] font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase font-semibold">Commitment to Quality</p>
              </Card3D>
            </div>

            {/* Action Buttons: Strict 70/20/10 Balance with Color Animations */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              {/* Primary CTA (Cherry Red 10%) */}
              <a
                href="#projects"
                className="px-6 py-3.5 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] rounded-xl transition-all duration-300 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_5px_0px_0px_#CD0000] flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] group"
              >
                <span>View My Work</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>

              {/* Secondary CTA (Black 20%) */}
              <a
                href="#contact"
                className="px-6 py-3.5 text-xs font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] bg-[#EFEDE6] dark:bg-[#161616] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] border-[1.5px] border-[#000000] dark:border-[#333333] rounded-xl transition-all duration-300 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_5px_0px_0px_#CD0000] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#000000]"
              >
                Let's Talk
              </a>

              {/* CV Action */}
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] dark:hover:text-[#CD0000] transition-colors py-2 px-2 underline underline-offset-4 decoration-[#CD0000] cursor-pointer group"
              >
                <FileText className="w-4 h-4 text-[#CD0000] group-hover:scale-110 transition-transform duration-200" />
                <span>Curriculum Vitae</span>
              </button>
            </div>

            {/* Specialization Strip with Interactive Tech Badges */}
            <div className="pt-4 border-t border-[#000000]/15 dark:border-[#222222]">
              <p className="text-[10px] font-mono uppercase tracking-widest text-[#000000]/60 dark:text-[#EFEDE6]/60 mb-2.5 font-bold">
                Core Tech Stack
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono font-bold">
                {[
                  'React.js',
                  'JavaScript',
                  'Tailwind CSS',
                  'Node.js',
                  'Python',
                  'Power BI',
                  'SQL',
                  'Excel',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-[#FFFFFF] dark:bg-[#141414] border border-[#000000]/30 dark:border-[#2A2A2A] hover:border-[#CD0000] hover:text-[#CD0000] hover:shadow-[2px_2px_0px_0px_#CD0000] rounded-md transition-all duration-200 text-[#000000] dark:text-[#EFEDE6] text-[11px] cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 3D Portrait & Studio */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <Hero3DPortrait />
          </div>

        </div>

        {/* Scroll Prompt */}
        <div className="mt-14 flex justify-center">
          <a
            href="#about"
            className="flex flex-col items-center gap-1.5 text-xs text-[#000000]/70 dark:text-[#EFEDE6]/70 hover:text-[#CD0000] transition-colors group"
            aria-label="Scroll to About section"
          >
            <span className="font-mono text-[10px] tracking-widest uppercase font-bold group-hover:tracking-wider transition-all">
              EXPLORE ARCHIVE
            </span>
            <ArrowDown className="w-4 h-4 animate-bounce text-[#CD0000]" />
          </a>
        </div>
      </div>
    </section>
  );
};
