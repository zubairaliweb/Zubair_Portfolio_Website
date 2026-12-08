import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'dark' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-xs sm:text-sm',
    lg: 'px-6 py-3.5 text-sm',
  }[size];

  const variantClasses = {
    primary:
      'bg-[#CD0000] text-[#EFEDE6] hover:bg-[#000000] dark:hover:bg-[#EFEDE6] dark:hover:text-[#000000] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_5px_0px_0px_#CD0000]',
    secondary:
      'bg-[#EFEDE6] dark:bg-[#141414] text-[#000000] dark:text-[#EFEDE6] hover:bg-[#000000] dark:hover:bg-[#CD0000] hover:text-[#EFEDE6] border-[1.5px] border-[#000000] dark:border-[#2A2A2A] shadow-[3px_3px_0px_0px_#000000] dark:shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_5px_0px_0px_#CD0000]',
    dark:
      'bg-[#000000] dark:bg-[#1A1A1A] text-[#EFEDE6] hover:bg-[#CD0000] border border-[#000000] dark:border-[#333333] shadow-[3px_3px_0px_0px_#CD0000] hover:shadow-[4px_5px_0px_0px_#000000] dark:hover:shadow-[4px_5px_0px_0px_#CD0000]',
    outline:
      'bg-transparent text-[#000000] dark:text-[#EFEDE6] hover:text-[#CD0000] border border-[#000000] dark:border-[#333333] hover:border-[#CD0000]',
  }[variant];

  return (
    <button
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 font-mono font-black uppercase tracking-wider rounded-xl transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CD0000] ${sizeClasses} ${variantClasses} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <span className="shrink-0">{icon}</span>}
    </button>
  );
};
