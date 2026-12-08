import React from 'react';
import { Search, Compass, Cpu, CheckCircle } from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      tagline: 'Understand the project, requirements, and business goals',
      description: 'We align on your exact project objectives, target audience, technical scope, and functional expectations to establish a crystal-clear baseline.',
      icon: <Search className="w-5 h-5 text-[#CD0000]" />
    },
    {
      step: '02',
      title: 'Plan',
      tagline: 'Architect structure, user journeys, and data schemas',
      description: 'I draft component hierarchies, design tokens, database schemas, and data pipelines to ensure zero ambiguity before code is committed.',
      icon: <Compass className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />
    },
    {
      step: '03',
      title: 'Build',
      tagline: 'Develop with modern web technologies and clean data models',
      description: 'Hands-on development using React.js, Tailwind CSS, modular Node/Express services, or structured SQL and Power BI dashboards with frequent check-ins.',
      icon: <Cpu className="w-5 h-5 text-[#CD0000]" />
    },
    {
      step: '04',
      title: 'Deliver',
      tagline: 'Rigorous cross-device testing, review, and deployment',
      description: 'Comprehensive QA across viewports and browsers, performance verification, and complete deployment handover with clean documentation.',
      icon: <CheckCircle className="w-5 h-5 text-[#000000] dark:text-[#EFEDE6]" />
    }
  ];

  return (
    <section id="process" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="process" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
            Work Process
          </h2>
          <p className="mt-4 text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed">
            A disciplined four-phase pipeline ensuring predictability, speed, and high-standard outcomes.
          </p>
        </div>

        {/* 4 Process Steps Upgraded with Card3D */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((item, idx) => (
            <Card3D
              key={idx}
              accent="cherry"
              maxTilt={4.5}
              lift={8}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#000000]/15 dark:border-[#262626]">
                  <div className="w-10 h-10 rounded-lg bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#CD0000] group-hover:bg-[#FFFFFF] dark:group-hover:bg-[#222222]">
                    {item.icon}
                  </div>
                  <span className="text-xl font-mono font-black text-[#CD0000]">
                    {item.step}
                  </span>
                </div>

                <h3 className="text-xl font-black text-[#000000] dark:text-[#EFEDE6] uppercase tracking-tight group-hover:text-[#CD0000] transition-colors duration-250">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase">
                  {item.tagline}
                </p>

                <p className="mt-3 text-xs text-[#000000]/80 dark:text-[#EFEDE6]/80 leading-relaxed font-medium">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#000000]/10 dark:border-[#262626] flex items-center justify-between text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60">
                <span>PHASE {idx + 1} OF 4</span>
                <span className="text-[#CD0000] font-bold">READY</span>
              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
};
