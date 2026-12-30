import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";
import { BookCallLink } from "./PageBlocks";

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b bg-cream/85 backdrop-blur-[14px]">
      <nav
        aria-label="Main"
        className="container-site relative flex h-[var(--nav-h)] items-center justify-between gap-3"
      >
        <a href="/#top" aria-label="Up2Linked home" className="py-2 text-[1.375rem] md:text-2xl">
          <BrandWordmark />
        </a>

        <ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative block px-0.5 py-2.5 text-[0.9375rem] font-medium text-muted transition-colors after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-lime after:transition-transform after:duration-250 hover:text-ink hover:after:scale-x-100"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <BookCallLink
            arrow={false}
            className="hidden h-11 px-5.5 text-[0.9375rem] min-[30rem]:inline-flex"
          />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={menuOpen}
            aria-controls={menuId}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full lg:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        id={menuId}
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100svh-var(--nav-h))] overflow-y-auto border-y bg-cream shadow-[0_24px_40px_-24px_rgb(17_19_16/0.25)] transition-opacity duration-200 starting:opacity-0 lg:hidden"
      >
        <div className="container-site pb-8 pt-2">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="type-card block border-b py-4.5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div onClick={() => setMenuOpen(false)}>
            <BookCallLink className="mt-7 w-full" />
          </div>
        </div>
      </div>
    </header>
  );
}
