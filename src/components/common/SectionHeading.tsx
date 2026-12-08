import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  title: string | React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  centered = false,
  className = '',
}) => {
  return (
    <div className={`max-w-3xl mb-14 lg:mb-16 ${centered ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EFEDE6] dark:bg-[#121212] border-[1.5px] border-[#000000] dark:border-[#2A2A2A] rounded-md text-[11px] font-mono font-bold text-[#000000] dark:text-[#EFEDE6] uppercase tracking-wider mb-4 shadow-[2px_2px_0px_0px_#000000] dark:shadow-[2px_2px_0px_0px_#CD0000] hover:shadow-[3px_3px_0px_0px_#CD0000] transition-all duration-200">
          {eyebrowIcon || (
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CD0000] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CD0000]"></span>
            </span>
          )}
          <span>{eyebrow}</span>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#000000] dark:text-[#EFEDE6] tracking-tight uppercase leading-[1.08]">
        {title}
      </h2>

      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg text-[#000000]/80 dark:text-[#EFEDE6]/80 font-medium leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'border-l-2 border-[#CD0000] pl-4 max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
