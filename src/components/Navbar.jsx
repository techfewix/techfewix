import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { LuMenu, LuMoon, LuSun, LuX } from "react-icons/lu";
import Logo from "./Logo";
import { nav } from "../data";
import { useTheme } from "../theme";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useTheme();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const link = ({ isActive }) =>
    `border-b-2 py-1 transition-colors ${isActive ? "border-a2 text-ink" : "border-transparent text-mute hover:text-ink"}`;
  const iconBtn = "grid size-10 place-items-center rounded-full border border-line bg-card text-ink";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors ${scrolled || open ? "border-line bg-base/80 backdrop-blur-xl" : "border-transparent"}`}>
      <nav className="mx-auto flex h-[72px] w-full max-w-[1200px] items-center gap-3 px-5" aria-label="Main">
        <Logo />
        <div className="ml-auto hidden gap-7 text-[15px] md:flex">
          {nav.map(([label, to]) => (
            <NavLink key={to} to={to} end={to === "/"} className={link}>{label}</NavLink>
          ))}
        </div>
        <button onClick={toggle} className={`${iconBtn} ml-auto md:ml-0`} aria-label="Toggle theme">
          {dark ? <LuSun size={18} /> : <LuMoon size={18} />}
        </button>
        <Link to="/contact" className="hidden rounded-full bg-gradient-to-r from-a1 to-a3 px-5 py-2.5 text-[15px] font-medium text-white shadow-lg shadow-a1/30 md:inline-block">
          Let’s Talk
        </Link>
        <button onClick={() => setOpen((o) => !o)} className={`${iconBtn} md:hidden`} aria-label="Menu" aria-expanded={open}>
          {open ? <LuX size={18} /> : <LuMenu size={18} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-line md:hidden"
          >
            <div className="flex flex-col gap-4 px-5 py-6 text-lg">
              {nav.map(([label, to]) => (
                <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => (isActive ? "text-a2" : "text-mute")}>{label}</NavLink>
              ))}
              <Link to="/contact" className="mt-2 rounded-full bg-gradient-to-r from-a1 to-a3 px-6 py-3 text-center font-medium text-white">Let’s Talk</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
