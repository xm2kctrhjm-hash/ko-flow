import { useState, useEffect, useRef } from 'react';

interface UseTypewriterOptions {
  words: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
}

export function useTypewriter({
  words,
  typeSpeed = 600,
  deleteSpeed = 400,
  holdTime = 2500,
}: UseTypewriterOptions) {
  const [displayed, setDisplayed] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'holding' | 'deleting'>('typing');
  const rafRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);
  const charIndexRef = useRef<number>(0);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const tick = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;

      if (phase === 'typing') {
        const charsToShow = Math.floor((elapsed / typeSpeed) * currentWord.length);
        const clamped = Math.min(charsToShow, currentWord.length);
        charIndexRef.current = clamped;
        setDisplayed(currentWord.slice(0, clamped));

        if (clamped < currentWord.length) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setPhase('holding');
          startTimeRef.current = 0;
        }
      } else if (phase === 'holding') {
        if (elapsed >= holdTime) {
          setPhase('deleting');
          startTimeRef.current = 0;
          charIndexRef.current = currentWord.length;
        } else {
          rafRef.current = requestAnimationFrame(tick);
        }
      } else if (phase === 'deleting') {
        const remaining = Math.max(
          0,
          currentWord.length - Math.floor((elapsed / deleteSpeed) * currentWord.length)
        );
        setDisplayed(currentWord.slice(0, remaining));

        if (remaining > 0) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setWordIndex((i) => (i + 1) % words.length);
          setPhase('typing');
          startTimeRef.current = 0;
        }
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, wordIndex, words, typeSpeed, deleteSpeed, holdTime]);

  return { displayed, isTyping: phase === 'typing' };
}
