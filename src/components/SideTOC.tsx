import { useLocation } from 'react-router-dom';
import { sectionIds, sectionLabels } from '../data/site';
import { useScrollSpy } from '../hooks/useScrollSpy';

export function SideTOC() {
  const activeId = useScrollSpy(sectionIds);
  const { pathname } = useLocation();
  if (pathname !== '/') return null;

  return (
    <nav aria-label="Sommaire" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 min-[1560px]:flex">
      {sectionIds.map((id, i) => {
        const on = id === activeId;
        return (
          <a key={id} href={`#${id}`} aria-label={sectionLabels[id]} className="group flex items-center gap-3">
            <span className={`font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${on ? 'text-ion' : 'text-slate-500'} translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100`}>
              {String(i).padStart(2, '0')} {sectionLabels[id]}
            </span>
            <span className={`h-px transition-all duration-300 ${on ? 'w-8 bg-neon shadow-[0_0_8px_rgba(56,189,248,0.9)]' : 'w-3 bg-white/25 group-hover:w-5'}`} />
          </a>
        );
      })}
    </nav>
  );
}
