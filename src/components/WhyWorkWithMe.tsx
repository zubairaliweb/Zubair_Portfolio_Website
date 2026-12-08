import React from 'react';
import { Code2, Smartphone, BarChart3, MessageSquare } from 'lucide-react';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

export const WhyWorkWithMe: React.FC = () => {
  const reasons = [
    {
      icon: <Code2 className="w-6 h-6 text-[#CD0000]" />,
      number: '01',
      title: 'Clean, Maintainable Code',
      description: 'Writing structured, readable components and modular server logic that you and your team can easily scale and maintain without technical debt.'
    },
    {
      icon: <Smartphone className="w-6 h-6 text-[#000000] dark:text-[#EFEDE6]" />,
      number: '02',
      title: 'Responsive Design First',
      description: 'Every layout is crafted with mobile-first disciplines, ensuring seamless user experiences from compact smartphones to ultra-wide desktop monitors.'
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-[#CD0000]" />,
      number: '03',
      title: 'Data-Driven Mindset',
      description: 'Bridging technical development with analytical reasoning — understanding not just how software functions, but the business metrics it directly moves.'
    },
    {
      icon: <MessageSquare className="w-6 h-6 text-[#000000] dark:text-[#EFEDE6]" />,
      number: '04',
      title: 'Direct, Clear Communication',
      description: 'Transparent updates, realistic timelines, and active listening. I keep you informed at every milestone from discovery to final delivery.'
    }
  ];

  return (
    <section id="why-me" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="why-me" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
            Why Work With Me?
          </h2>
          <p className="mt-4 text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed">
            The core operating tenets I bring to every software engagement, freelance contract, and technical team.
          </p>
        </div>

        {/* 4 Cards Grid Upgraded with Card3D */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, idx) => (
            <Card3D
              key={idx}
              accent="cherry"
              maxTilt={4.5}
              lift={8}
              className="p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#000000]/10 dark:border-[#262626]">
                  <div className="w-12 h-12 rounded-lg bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#CD0000] group-hover:bg-[#FFFFFF] dark:group-hover:bg-[#222222]">
                    {r.icon}
                  </div>
                  <span className="text-xs font-mono font-black text-[#CD0000]">
                    //{r.number}
                  </span>
                </div>

                <h3 className="text-lg font-black text-[#000000] dark:text-[#EFEDE6] uppercase tracking-tight group-hover:text-[#CD0000] transition-colors duration-250">
                  {r.title}
                </h3>

                <p className="mt-3 text-xs text-[#000000]/80 dark:text-[#EFEDE6]/80 leading-relaxed font-medium">
                  {r.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#000000]/10 dark:border-[#262626] flex items-center justify-between text-[10px] font-mono text-[#000000]/60 dark:text-[#EFEDE6]/60">
                <span>STANDARD</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#CD0000] transition-all duration-300 group-hover:scale-150 group-hover:shadow-[0_0_8px_#CD0000]" />
              </div>
            </Card3D>
          ))}
        </div>

      </div>
    </section>
  );
};
