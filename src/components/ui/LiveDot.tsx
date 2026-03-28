import React from 'react';

interface LiveDotProps {
  color?: string;
  size?: number;
  className?: string;
}

export function LiveDot({ color = '#22c55e', size = 8, className = '' }: LiveDotProps) {
  return (
    <span className={`relative inline-flex ${className}`} style={{ width: size, height: size }}>
      <span
        className="absolute inset-0 rounded-full animate-pulse-ring"
        style={{ backgroundColor: color, opacity: 0.5 }}
      />
      <span
        className="relative rounded-full"
        style={{ width: size, height: size, backgroundColor: color }}
      />
    </span>
  );
}
