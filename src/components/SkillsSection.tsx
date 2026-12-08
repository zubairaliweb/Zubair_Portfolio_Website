import React, { useState } from 'react';
import { 
  Code2, 
  Terminal, 
  FileSpreadsheet, 
  GitBranch, 
  Layers,
  Database,
  FileCode2,
  BarChart2
} from 'lucide-react';
import { SkillItem } from '../types/portfolio';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';
import { SKILLS_DATA } from '../data/skills';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'data' | 'tools'>('all');

  const filteredSkills = activeCategory === 'all' 
    ? SKILLS_DATA 
    : SKILLS_DATA.filter(s => {
        if (activeCategory === 'frontend') return s.category === 'frontend';
        if (activeCategory === 'backend') return s.category === 'backend';
        if (activeCategory === 'data') return s.category === 'data';
        if (activeCategory === 'tools') return s.category === 'tools';
        return true;
      });

  const getIcon = (type: string) => {
    switch (type) {
      case 'react':
      case 'js':
      case 'html':
      case 'css':
        return <Code2 className="w-5 h-5 text-[#CD0000]" />;
      case 'tailwind':
      case 'api':
      case 'node':
      case 'express':
        return <Layers className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />;
      case 'excel':
      case 'powerbi':
      case 'viz':
      case 'dashboard':
        return <BarChart2 className="w-5 h-5 text-[#CD0000]" />;
      case 'sql':
      case 'clean':
        return <Database className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />;
      case 'python':
        return <Terminal className="w-5 h-5 text-[#CD0000]" />;
      case 'git':
      case 'github':
        return <GitBranch className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />;
      default:
        return <FileCode2 className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="skills" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
              Skills &amp; Technologies
            </h2>
            <p className="mt-2 text-base text-[#000000]/75 dark:text-[#EFEDE6]/75 max-w-xl font-medium">
              Specialized competency across frontend interfaces, server-side development, and rigorous data analysis.
            </p>
          </div>

          {/* Category Filter Tabs: Strict Editorial Style */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'frontend', label: 'Frontend' },
              { id: 'backend', label: 'Backend' },
              { id: 'data', label: 'Data Analysis' },
              { id: 'tools', label: 'Tools' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider transition-all border rounded-md cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#CD0000] text-[#EFEDE6] border-[#000000] dark:border-[#CD0000] shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#EFEDE6]'
                    : 'bg-[#FFFFFF] dark:bg-[#141414] text-[#000000] dark:text-[#EFEDE6] border-[#000000]/25 dark:border-[#2A2A2A] hover:border-[#000000] dark:hover:border-[#CD0000]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid: Upgraded 3D Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => (
            <Card3D
              key={skill.name}
              accent="cherry"
              maxTilt={4.5}
              lift={8}
              className="p-5"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000]/80 dark:border-[#333333] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-0.5 group-hover:rotate-3 group-hover:border-[#CD0000] group-hover:bg-[#FFFFFF] dark:group-hover:bg-[#222222]">
                    {getIcon(skill.iconType)}
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] border border-transparent dark:border-[#333333]">
                    {skill.category}
                  </span>
                </div>

                <h3 className="text-base font-extrabold text-[#000000] dark:text-[#EFEDE6] tracking-tight group-hover:text-[#CD0000] transition-colors duration-250">
                  {skill.name}
                </h3>
                
                <p className="mt-1.5 text-xs text-[#000000]/75 dark:text-[#EFEDE6]/75 leading-relaxed font-medium">
                  {skill.proficiencyNote}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#000000]/10 dark:border-[#262626] flex items-center justify-between text-[10px] font-mono">
                <span className="text-[#000000]/60 dark:text-[#EFEDE6]/60 uppercase tracking-wide">VERIFIED PROFICIENCY</span>
                <span className="w-2 h-2 rounded-full bg-[#CD0000] transition-all duration-300 group-hover:scale-125 group-hover:shadow-[0_0_8px_#CD0000]" />
              </div>
            </Card3D>
          ))}
        </div>

        {/* Bottom Editorial Callout Strip */}
        <div className="mt-12 p-5 bg-[#000000] dark:bg-[#0E0E0E] text-[#EFEDE6] border-[1.5px] border-[#000000] dark:border-[#262626] rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.9)] dark:shadow-[4px_4px_0px_0px_#CD0000] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-mono font-black uppercase tracking-wider text-[#CD0000]">
              ACADEMIC FOUNDATION + PRACTICAL EXECUTION
            </p>
            <p className="text-xs text-[#EFEDE6]/80 font-medium">
              Every tool and framework is applied with disciplined software engineering standards and analytical precision.
            </p>
          </div>
          <a
            href="#projects"
            className="text-xs font-mono font-bold uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] px-4 py-2 border border-[#CD0000] hover:bg-[#EFEDE6] hover:text-[#000000] transition-colors whitespace-nowrap rounded"
          >
            SEE APPLIED PROJECTS →
          </a>
        </div>

      </div>
    </section>
  );
};
