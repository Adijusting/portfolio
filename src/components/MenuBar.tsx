import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { navSections } from "../data/portfolio";

const routeOf = (id: string) => (id === "top" ? "/" : `/${id}`);

/** ASCII wordmark that links home. */
function Logo() {
  return (
    <Link to="/" aria-label="Aditya Deshpande — home" className="ascii-brand">
      <span aria-hidden="true">[AD]</span>
    </Link>
  );
}

export default function MenuBar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  // Close the mobile menu on Escape or outside click.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <header className="menubar">
      <nav
        ref={navRef}
        aria-label="Main"
        className="container-site relative flex h-full items-center justify-between gap-2"
      >
        <Logo />
        <ul className="hidden items-center gap-1 md:flex">
          {navSections.map((s) => (
            <li key={s.id}>
              <NavLink
                to={routeOf(s.id)}
                end={s.id === "top"}
                className={({ isActive }) => `menubar-link${isActive ? " active" : ""}`}
              >
                {s.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menubar-link md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "[x]" : "[menu]"}
        </button>

        {open && (
          <div id="mobile-menu" className="menu-panel absolute left-0 right-0 top-[calc(100%+2px)] md:hidden">
            <ul>
              {navSections.map((s) => (
                <li key={s.id}>
                  <NavLink
                    to={routeOf(s.id)}
                    end={s.id === "top"}
                    className={({ isActive }) => `menubar-link block w-full px-3 py-2.5${isActive ? " active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    {s.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
