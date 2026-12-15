import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { company, navLinks } from "@/data/site";
import Logo from "@/components/Logo";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40">
      {/* Utility strip */}
      <div className="hidden bg-ink text-paper/70 md:block">
        <div className="container flex h-9 items-center justify-between font-mono text-[0.7rem] uppercase tracking-[0.08em]">
          <span>
            {company.address.line1}, {company.address.city}
          </span>
          <div className="flex items-center gap-6">
            <span>Mon–Sat · 9:00–18:00</span>
            <a href={`tel:${company.phone.tel}`} className="text-paper hover:text-white">
              {company.phone.display}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "border-b bg-paper/95 backdrop-blur-sm transition-colors",
          scrolled || open ? "border-rule" : "border-transparent",
        )}
      >
        <div className="container flex h-[4.5rem] items-center justify-between gap-8">
          <Logo />

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  cn(
                    "relative px-4 py-2 text-[0.94rem] transition-colors",
                    isActive
                      ? "text-ink after:absolute after:inset-x-4 after:-bottom-[1.15rem] after:h-[2px] after:bg-signal"
                      : "text-steel hover:text-ink",
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/contact" className="btn btn-primary hidden h-10 px-5 text-sm sm:inline-flex">
              Request a quote
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="-mr-2 flex h-10 w-10 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-5 bg-ink transition-transform duration-200",
                    open && "translate-y-[5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] w-5 bg-ink transition-transform duration-200",
                    open && "-translate-y-[5.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[4.5rem] z-30 flex flex-col bg-paper md:top-[6.75rem] lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
          "transition-[opacity,visibility] duration-200",
        )}
      >
        <nav aria-label="Mobile" className="container flex-1 overflow-y-auto pt-4">
          {navLinks.map((link, i) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                cn(
                  "flex items-baseline gap-4 border-b border-rule py-4 font-display text-[1.75rem] font-semibold tracking-tight",
                  isActive ? "text-ink" : "text-steel",
                )
              }
            >
              <span className="label w-6">{String(i + 1).padStart(2, "0")}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>
        <div className="container grid grid-cols-2 gap-2 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
          <a href={`tel:${company.phone.tel}`} className="btn btn-outline">
            Call
          </a>
          <Link to="/contact" className="btn btn-primary">
            Request a quote
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
