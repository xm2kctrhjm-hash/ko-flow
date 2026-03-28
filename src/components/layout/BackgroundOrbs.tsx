import React from 'react';

export function BackgroundOrbs() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute rounded-full animate-orb-1"
        style={{
          width: 400,
          height: 400,
          top: '10%',
          left: '5%',
          background: 'rgba(99,102,241,0.08)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute rounded-full animate-orb-2"
        style={{
          width: 400,
          height: 400,
          top: '50%',
          right: '5%',
          background: 'rgba(139,92,246,0.06)',
          filter: 'blur(80px)',
        }}
      />
      <div
        className="absolute rounded-full animate-orb-1"
        style={{
          width: 300,
          height: 300,
          bottom: '15%',
          left: '30%',
          background: 'rgba(99,102,241,0.07)',
          filter: 'blur(60px)',
          animationDelay: '4s',
        }}
      />
      <div
        className="absolute rounded-full animate-orb-2"
        style={{
          width: 350,
          height: 350,
          bottom: '30%',
          right: '20%',
          background: 'rgba(139,92,246,0.05)',
          filter: 'blur(70px)',
          animationDelay: '8s',
        }}
      />
    </div>
  );
}
