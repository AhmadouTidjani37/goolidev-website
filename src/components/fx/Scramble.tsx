import { useEffect, useState } from 'react';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}#';

/** Fait défiler des mots avec un effet de décodage. */
export function Scramble({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let idx = 0, frame = 0, raf = 0;
    let timer: number;
    const run = () => {
      idx = (idx + 1) % words.length;
      const target = words[idx];
      const len = Math.max(target.length, text.length);
      frame = 0;
      const step = () => {
        frame++;
        let out = '';
        for (let i = 0; i < len; i++) {
          const reveal = frame - i * 1.6;
          if (reveal > 6) out += target[i] ?? '';
          else if (i < target.length) out += target[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
        }
        setText(out);
        if (out !== target) raf = requestAnimationFrame(step);
      };
      step();
      timer = window.setTimeout(run, interval);
    };
    timer = window.setTimeout(run, interval);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, interval]);

  return <span aria-live="polite">{text}</span>;
}
