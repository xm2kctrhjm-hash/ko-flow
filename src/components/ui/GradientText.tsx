import React from 'react';

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: string;
}

export function GradientText({ children, className = '', style, as: Tag = 'span' }: GradientTextProps) {
  const gradientStyle: React.CSSProperties = {
    background: 'linear-gradient(90deg, #818cf8, #a78bfa, #67e8f9)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    ...style,
  };

  return React.createElement(Tag, { className: `gradient-text ${className}`, style: gradientStyle }, children);
}
