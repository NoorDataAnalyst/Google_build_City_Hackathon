import React from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'emerald' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-slate-900 text-white hover:bg-slate-800 border border-slate-900 shadow-xs',
  secondary:
    'bg-indigo-600 text-white hover:bg-indigo-700 border border-indigo-600 shadow-xs',
  outline:
    'bg-white text-slate-800 hover:bg-slate-50 border border-slate-300',
  ghost:
    'bg-transparent text-slate-700 hover:bg-slate-100 border border-transparent',
  emerald:
    'bg-emerald-700 text-white hover:bg-emerald-800 border border-emerald-700 shadow-xs',
  danger:
    'bg-red-600 text-white hover:bg-red-700 border border-red-600 shadow-xs',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs font-medium rounded-lg min-h-[36px]',
  md: 'px-4 py-2 text-sm font-medium rounded-lg min-h-[40px]',
  lg: 'px-6 py-3 text-sm font-semibold rounded-lg min-h-[44px]',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
