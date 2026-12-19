import { useEffect, useRef, type ElementType, type ReactNode, type CSSProperties } from 'react';

type Props = { children: ReactNode; delay?: number; className?: string; as?: ElementType; style?: CSSProperties };

/** Fait apparaître son contenu en douceur quand il entre à l'écran. */
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', style }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </Tag>
  );
}
