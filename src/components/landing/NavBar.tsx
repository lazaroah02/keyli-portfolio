import { useEffect, useRef, useState } from "react";

import { navItems, site } from "@/constants";

type NavIconName = "menu" | "close";

const navIconPaths: Record<NavIconName, string[]> = {
  menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  close: ["M6 6l12 12", "M18 6 6 18"],
};

function NavIcon({
  name,
  className,
}: {
  name: NavIconName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {navIconPaths[name].map((path) => (
        <path key={path} d={path} />
      ))}
    </svg>
  );
}

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>(navItems[0].id);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    // El observer vigila una banda muy fina (~1% del alto de la ventana) a la
    // altura de la "línea de lectura". Así secciones altas como Proyectos
    // (mucho más altas que la ventana) sí disparan el aviso al cruzar la línea.
    const lineRatio = 0.3;

    const updateActive = () => {
      const line = window.innerHeight * lineRatio;
      let current = sections[0];

      // La última sección cuyo inicio ya pasó la línea es la que la contiene.
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) {
          current = section;
        }
      }

      setActiveId(current.id);
    };

    const observer = new IntersectionObserver(updateActive, {
      rootMargin: "-30% 0px -69% 0px",
      threshold: 0,
    });

    for (const section of sections) {
      observer.observe(section);
    }

    updateActive();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (
        !panelRef.current?.contains(target) &&
        !toggleRef.current?.contains(target)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMenuOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-shell via-shell/90 to-transparent" />

      <div className="mx-auto flex w-full max-w-shell items-center justify-between px-5 py-3 sm:px-8 lg:px-18 lg:py-5">
        <a
          href="#inicio"
          className="relative z-10 inline-flex min-h-11 items-center font-display text-xl font-semibold tracking-tight text-accent transition-opacity hover:opacity-80 sm:text-2xl xl:text-3xl"
          aria-label={`${site.name} — Inicio`}
        >
          {site.name}
        </a>

        <nav
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 rounded-full bg-white px-8 py-4 shadow-soft lg:flex xl:gap-16 xl:px-16 xl:py-5"
          aria-label="Navegación principal"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;

            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link font-display text-base font-medium leading-none xl:text-2xl${isActive ? " is-active" : ""}`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="relative z-10 inline-flex size-12 items-center justify-center rounded-full bg-white text-ink shadow-soft transition-colors hover:text-accent lg:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          aria-label={
            isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
          }
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <NavIcon name={isMenuOpen ? "close" : "menu"} className="size-6" />
        </button>
      </div>

      <div
        ref={panelRef}
        id="mobile-nav"
        className="pointer-events-none absolute inset-x-0 top-full overflow-hidden px-5 pb-20 sm:px-8 lg:hidden"
        inert={!isMenuOpen}
      >
        <nav
          className={`pointer-events-auto mx-auto max-w-page rounded-card bg-white p-3 shadow-card transition-transform duration-300 ease-out motion-reduce:transition-none${isMenuOpen ? " translate-y-0 mt-5" : " -translate-y-full"}`}
          aria-label="Navegación móvil"
        >
          <ul>
            {navItems.map((item) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`nav-link block rounded-2xl px-5 py-3.5 font-display text-lg font-medium${isActive ? " is-active" : ""}`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
