import React from 'react';

interface EyebrowLabelProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function EyebrowLabel({ children, className = '', style }: EyebrowLabelProps) {
  return (
    <span
      className={`font-mono-code text-xs font-medium tracking-widest uppercase ${className}`}
      style={{ color: '#818cf8', ...style }}
    >
      {children}
    </span>
  );
}
