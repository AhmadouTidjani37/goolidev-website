import { useEffect, useRef } from 'react';

/** Lumière qui suit le curseur + barre de progression de lecture. */
export function Ambient() {
  const glow = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !glow.current) return;
      glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
      glow.current.style.opacity = '1';
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); };
  }, []);
  return (
    <>
      <div ref={bar} aria-hidden="true" className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-to-r from-brand-500 via-neon to-white" style={{ transform: 'scaleX(0)' }} />
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500 md:block"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,0.07), transparent 60%)' }}
      />
    </>
  );
}
