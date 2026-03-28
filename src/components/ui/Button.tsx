import React, { forwardRef } from 'react';
import { useMagneticButton } from '../../hooks/useMagneticButton';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  magnetic?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', magnetic = true, children, className = '', style, ...props }, _ref) => {
    const magRef = useMagneticButton<HTMLButtonElement>();

    const base = 'inline-flex items-center justify-center font-dm font-medium rounded-xl transition-all duration-200 cursor-pointer select-none';

    const sizes: Record<string, string> = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-sm',
      lg: 'px-8 py-4 text-base',
    };

    const variants: Record<string, string> = {
      primary: '',
      ghost: 'border border-white/10 text-white/70 hover:text-white hover:border-white/20 hover:bg-white/5',
      outline: 'border border-indigo-500/40 text-indigo-300 hover:border-indigo-500/70 hover:bg-indigo-500/10',
    };

    const primaryStyle: React.CSSProperties =
      variant === 'primary'
        ? {
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            boxShadow: '0 0 20px rgba(99,102,241,0.25)',
            color: '#ffffff',
            ...style,
          }
        : (style ?? {});

    const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (variant === 'primary') {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 40px rgba(99,102,241,0.5)';
      }
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (variant === 'primary') {
        (e.currentTarget as HTMLButtonElement).style.boxShadow = '0 0 20px rgba(99,102,241,0.25)';
      }
    };

    return (
      <button
        ref={magnetic ? (magRef as React.RefObject<HTMLButtonElement>) : undefined}
        className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
        style={primaryStyle}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
