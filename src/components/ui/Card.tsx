import React from 'react';
import { useCardTilt } from '../../hooks/useCardTilt';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function Card({ children, className = '', tilt = true, style, onClick }: CardProps) {
  const tiltRef = useCardTilt<HTMLDivElement>();

  return (
    <div
      ref={tilt ? (tiltRef as React.RefObject<HTMLDivElement>) : undefined}
      className={`rounded-2xl border transition-colors duration-200 ${className}`}
      style={{
        background: 'var(--bg-card)',
        borderColor: 'var(--border-default)',
        ...style,
      }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
