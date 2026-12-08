import React, { useState } from 'react';
import { Globe, Code2, FileSpreadsheet, Layers, ArrowUpRight } from 'lucide-react';
import { Service } from '../types/portfolio';
import { ServiceDetailModal } from './ServiceDetailModal';
import { Card3D } from './Card3D';
import { SectionBackground } from './SectionBackground';

import { SERVICES_DATA } from '../data/services';

interface ServicesSectionProps {
  onSelectServiceForContact: (title: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForContact }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const services = SERVICES_DATA;

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'web':
        return <Globe className="w-6 h-6 text-[#000000] dark:text-[#EFEDE6]" />;
      case 'react':
        return <Code2 className="w-6 h-6 text-[#CD0000]" />;
      case 'data':
        return <FileSpreadsheet className="w-6 h-6 text-[#CD0000]" />;
      case 'fullstack':
        return <Layers className="w-6 h-6 text-[#000000] dark:text-[#EFEDE6]" />;
      default:
        return <Globe className="w-6 h-6 text-[#000000] dark:text-[#EFEDE6]" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-[#EFEDE6] dark:bg-[#000000] border-b border-[#000000]/10 dark:border-[#222222] transition-colors duration-300">
      {/* 3D Animated Section Background */}
      <SectionBackground variant="services" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl sm:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase">
            Services &amp; Offerings
          </h2>
          <p className="mt-4 text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed">
            Focused, dependable digital craftsmanship across modern frontends, robust server services, and clear data visualization.
          </p>
        </div>

        {/* 4 Cards Grid Upgraded with Card3D */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card3D
              key={service.id}
              accent="cherry"
              maxTilt={4}
              lift={9}
              className="p-6 sm:p-8"
            >
              <div>
                {/* Number & Icon Row */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#000000]/15 dark:border-[#262626]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#EFEDE6] dark:bg-[#1A1A1A] border border-[#000000] dark:border-[#333333] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-[#CD0000] group-hover:bg-[#FFFFFF] dark:group-hover:bg-[#222222]">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-xl font-mono font-black text-[#CD0000]">
                      //{service.number}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] border border-transparent dark:border-[#333333]">
                    SPECIFICATION READY
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase group-hover:text-[#CD0000] transition-colors duration-250">
                  {service.title}
                </h3>
                
                <p className="mt-2 text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 font-bold uppercase">
                  {service.tagline}
                </p>

                <p className="mt-4 text-sm text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
                  {service.description}
                </p>

                {/* Tech Badges */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 bg-[#EFEDE6] dark:bg-[#161616] border border-[#000000]/20 dark:border-[#2A2A2A] rounded text-[10px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Row */}
              <div className="mt-8 pt-4 border-t border-[#000000]/15 dark:border-[#262626] flex items-center justify-between gap-4">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs font-mono font-black uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] dark:hover:text-[#CD0000] flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Scope Details</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onSelectServiceForContact(service.title)}
                  className="px-4 py-2 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#000000] dark:bg-[#1A1A1A] hover:bg-[#CD0000] dark:hover:bg-[#CD0000] rounded transition-colors cursor-pointer border border-transparent dark:border-[#333333]"
                >
                  Hire for this
                </button>
              </div>
            </Card3D>
          ))}
        </div>

      </div>

      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onSelectServiceForContact={onSelectServiceForContact}
      />
    </section>
  );
};
