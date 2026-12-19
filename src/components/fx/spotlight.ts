import type { PointerEvent } from 'react';

/** À brancher sur onPointerMove d'une grille : chaque carte .spot reçoit la position de la souris. */
export function trackSpot(e: PointerEvent<HTMLElement>) {
  const cards = e.currentTarget.querySelectorAll<HTMLElement>('.spot');
  cards.forEach((c) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--x', `${e.clientX - r.left}px`);
    c.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
}
