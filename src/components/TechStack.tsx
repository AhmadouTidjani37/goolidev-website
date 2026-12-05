import { techStack } from '../data/techs';

export function TechStack() {
  return (
    <section
      aria-labelledby="stack-title"
      className="relative bg-white border-y border-gray-100 py-6 md:py-8"
    >
      <div className="mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8">
        <p id="stack-title" className="text-center text-xs md:text-sm font-medium text-gray-500 mb-5">
          Les technologies qui font tourner nos projets en production
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-10">
          {techStack.map((t) => (
            <li key={t.name} className="flex items-center gap-2 text-gray-600">
              <img
                src={t.icon}
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                className="w-6 h-6 md:w-7 md:h-7 object-contain"
                loading="lazy"
              />
              <span className="text-xs md:text-sm font-medium whitespace-nowrap">{t.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}