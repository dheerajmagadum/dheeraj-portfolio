import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navigation, site } from "../data/config";

export default function Navbar() {
  const [active, setActive] = useState("#home");
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActive(`#${visible[0].target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const media = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      if (media.matches) setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    media.addEventListener("change", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      media.removeEventListener("change", handleResize);
    };
  }, [open]);

  const linkClass = (href) =>
    `relative rounded-full px-3 py-2 text-sm transition-colors duration-300 ${
      active === href ? "text-text" : "text-text-muted hover:text-text"
    }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-content items-center justify-between rounded-full border border-border bg-bg-secondary/75 px-4 py-2.5 backdrop-blur-xl"
      >
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="font-display text-sm font-bold tracking-[0.24em] text-text sm:text-base"
        >
          {site.wordmark}
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {item.label}
              {active === item.href ? (
                <motion.span
                  layoutId={reduced ? undefined : "nav-active"}
                  className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-accent to-accent-2"
                />
              ) : null}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
          className="grid min-h-11 min-w-11 place-items-center rounded-full border border-border text-text md:hidden"
        >
          {open ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: reduced ? 0.15 : 0.25, ease: "easeOut" }}
            className="mx-auto mt-2 max-w-content overflow-hidden rounded-3xl border border-border bg-bg-secondary/95 p-2 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`min-h-11 rounded-2xl px-4 py-3 text-sm ${
                    active === item.href
                      ? "bg-white/[0.06] text-text"
                      : "text-text-muted hover:bg-white/[0.04] hover:text-text"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
