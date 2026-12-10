"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PencilLine } from "lucide-react";
import { sections, type SectionId } from "@/lib/site";
import { useI18n } from "@/lib/i18n";
import { scrollToSection, useActiveSection, useScrolled } from "@/lib/hooks";
import { Logo } from "@/components/ui/Logo";
import { DesktopNav } from "./DesktopNav";
import { BurgerIcon, MobileMenu } from "./MobileMenu";
import { LangSwitch } from "./LangSwitch";
import { useDemo } from "./DemoModal";

export function Header() {
  const { t } = useI18n();
  const demo = useDemo();
  const scrolled = useScrolled(12);
  const active = useActiveSection(sections);
  const [menuOpen, setMenuOpen] = useState(false);
  const pending = useRef<SectionId | null>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Прокрутка после закрытия меню — когда блокировка body уже снята
  useEffect(() => {
    if (!menuOpen && pending.current) {
      const id = pending.current;
      pending.current = null;
      requestAnimationFrame(() => scrollToSection(id));
    }
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow] duration-300 ${
          scrolled ? "bg-white/90 shadow-[0_8px_30px_-14px_rgba(58,42,143,0.3)] backdrop-blur-xl" : "bg-sky-100"
        }`}
      >
        <div className="container-site flex h-full items-center justify-between gap-2">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("top");
            }}
            aria-label={`Бала әлемі — ${t.common.toTop}`}
            className="flex shrink-0 items-center"
          >
            <Logo />
          </a>

          <DesktopNav active={active} onNavigate={scrollToSection} />

          <div className="flex items-center gap-1.5 min-[360px]:gap-2 sm:gap-3">
            <LangSwitch id="lang-header" />
            <button type="button" onClick={() => demo("enroll")} className="btn btn-sun hidden !min-h-11 !px-5 !text-[0.93rem] xl:inline-flex">
              <PencilLine className="size-4" aria-hidden="true" />
              {t.common.enroll}
            </button>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t.common.openMenu}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-12 place-items-center rounded-full bg-grape text-white shadow-soft transition-transform active:scale-90 lg:hidden"
            >
              <BurgerIcon open={menuOpen} className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        onNavigate={(id) => {
          pending.current = id;
          setMenuOpen(false);
        }}
        active={active}
        returnFocusRef={burgerRef}
      />
    </>
  );
}
