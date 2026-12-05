import { sectionIds, sectionLabels } from '../data/site';
import { useScrollSpy } from '../hooks/useScrollSpy';

export function SideTOC() {
  const activeId = useScrollSpy(sectionIds);

  return (
    <nav
      aria-label="Sommaire"
      className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 py-2"
    >
      {sectionIds.map((id) => {
        const isActive = id === activeId;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={sectionLabels[id]}
            className="group flex items-center gap-3 justify-end"
          >
            <span
              className={`text-xs font-medium transition-all duration-300 whitespace-nowrap ${
                isActive
                  ? 'text-brand-500 opacity-100 translate-x-0'
                  : 'text-gray-500 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {sectionLabels[id]}
            </span>
            <span
              className={`rounded-full transition-all duration-300 ease-out flex-shrink-0 ${
                isActive
                  ? 'w-[3px] h-6 bg-brand-500'
                  : 'w-[3px] h-[3px] bg-gray-300 group-hover:bg-gray-500 group-hover:h-3'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}