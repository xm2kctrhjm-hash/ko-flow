import { useRef, useEffect } from 'react';
import type { RefObject } from 'react';

export function useMagneticButton<T extends HTMLElement>(
  radius = 80,
  maxDrift = 12
): RefObject<T | null> {
  const ref = useRef<T>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = ref.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius) {
        const factor = (radius - dist) / radius;
        const tx = dx * factor * (maxDrift / radius) * 3;
        const ty = dy * factor * (maxDrift / radius) * 3;
        el.style.transform = `translate(${tx}px, ${ty}px)`;
        el.style.transition = 'transform 0.1s ease-out';
      } else {
        el.style.transform = 'translate(0, 0)';
        el.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
      }
    };

    const handleMouseLeave = () => {
      el.style.transform = 'translate(0, 0)';
      el.style.transition = 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)';
    };

    document.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [radius, maxDrift]);

  return ref;
}
