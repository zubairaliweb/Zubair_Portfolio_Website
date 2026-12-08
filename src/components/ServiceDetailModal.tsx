import React from 'react';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { Service } from '../types/portfolio';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
  onSelectServiceForContact: (title: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onSelectServiceForContact,
}) => {
  if (!service) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#000000]/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-[#EFEDE6] dark:bg-[#111111] text-[#000000] dark:text-[#EFEDE6] border-[1.5px] border-[#000000] dark:border-[#333333] rounded-xl p-6 sm:p-8 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35),6px_8px_0px_0px_#000000] dark:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.9),6px_8px_0px_0px_#CD0000] max-h-[90vh] overflow-y-auto transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-[#000000] dark:border-[#262626] pb-4 mb-6">
          <div>
            <span className="text-xs font-mono font-black text-[#CD0000] uppercase tracking-wider block">
              SERVICE SPECIFICATION // {service.number}
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase mt-1">
              {service.title}
            </h3>
            <p className="text-xs font-mono text-[#000000]/70 dark:text-[#EFEDE6]/70 mt-1 uppercase">
              {service.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 border border-[#000000] dark:border-[#333333] rounded bg-[#FFFFFF] dark:bg-[#1A1A1A] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#CD0000] hover:text-[#EFEDE6] transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="space-y-6">
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-2">
              Scope of Work
            </h4>
            <p className="text-sm text-[#000000]/85 dark:text-[#EFEDE6]/85 leading-relaxed font-medium">
              {service.description}
            </p>
          </div>

          {/* Key Deliverables */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-3">
              Key Deliverables
            </h4>
            <div className="space-y-2.5">
              {service.deliverables.map((item, idx) => (
                <div 
                  key={idx}
                  className="flex items-start gap-3 p-3 bg-[#FFFFFF] dark:bg-[#181818] border border-[#000000]/20 dark:border-[#2A2A2A] rounded-md"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#CD0000] shrink-0 mt-0.5" />
                  <span className="text-xs font-mono text-[#000000] dark:text-[#EFEDE6] font-bold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Used */}
          <div>
            <h4 className="text-xs font-mono font-black uppercase text-[#000000] dark:text-[#EFEDE6] tracking-wider mb-2">
              Primary Technologies
            </h4>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#000000] dark:bg-[#222222] text-[#EFEDE6] text-xs font-mono font-bold uppercase tracking-wider rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-8 pt-5 border-t-2 border-[#000000] dark:border-[#262626] flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 text-xs font-mono font-bold uppercase tracking-wider text-[#000000] dark:text-[#EFEDE6] border border-[#000000] dark:border-[#333333] hover:bg-[#FFFFFF] dark:hover:bg-[#222222] cursor-pointer rounded"
          >
            Close Details
          </button>

          <button
            onClick={() => {
              onClose();
              onSelectServiceForContact(service.title);
            }}
            className="w-full sm:w-auto px-6 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-[#EFEDE6] bg-[#CD0000] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] transition-colors flex items-center justify-center gap-2 shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#EFEDE6] cursor-pointer rounded"
          >
            <span>Request This Service</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
