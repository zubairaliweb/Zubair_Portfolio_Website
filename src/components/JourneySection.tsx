import React from 'react';
import { TimelineMilestone } from '../types/portfolio';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

import { JOURNEY_DATA } from '../data/journey';

export const JourneySection: React.FC = () => {
  const milestones: TimelineMilestone[] = JOURNEY_DATA;

  return (
    <section id="journey" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="journey" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
            My Journey &amp; Education
          </h2>
          <p className="mt-4 text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed">
            The progression of formal academic training in Computer Science paired with disciplined hands-on project engineering.
          </p>
        </div>

        {/* Timeline Structure */}
        <div className="relative border-l-2 border-[#000000] dark:border-[#333333] ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {milestones.map((item, idx) => (
            <div key={idx} className="relative group">
              
              {/* Timeline Node Marker */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-4 w-4 h-4 rounded-full bg-[#EFEDE6] dark:bg-[#111111] border-2 border-[#000000] dark:border-[#555555] group-hover:bg-[#CD0000] group-hover:border-[#CD0000] group-hover:shadow-[0_0_8px_#CD0000] transition-all duration-300 z-10" />

              {/* Milestone Card Upgraded with Card3D */}
              <Card3D
                accent="cherry"
                maxTilt={3}
                lift={7}
                className="p-6 sm:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-[#000000]/15 dark:border-[#262626]">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] text-xs font-mono font-bold uppercase rounded">
                      {item.period}
                    </span>
                    {item.type === 'education' && (
                      <span className="px-2 py-0.5 bg-[#CD0000] text-[#EFEDE6] text-[10px] font-mono font-bold uppercase rounded">
                        ACADEMIC DEGREE
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-mono font-bold text-[#000000]/70 dark:text-[#EFEDE6]/70 uppercase">
                    {item.institution}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#EFEDE6] uppercase tracking-tight group-hover:text-[#CD0000] transition-colors duration-250">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
                  {item.description}
                </p>

                {/* Skills strip */}
                <div className="mt-5 pt-4 border-t border-[#000000]/10 dark:border-[#262626] flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/15 dark:border-[#2A2A2A] rounded text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card3D>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
