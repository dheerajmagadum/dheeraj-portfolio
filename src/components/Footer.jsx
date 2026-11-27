import { useReducedMotion } from "framer-motion";
import { footer, site } from "../data/config";

export default function Footer() {
  const reduced = useReducedMotion();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="relative z-10 border-t border-border py-10">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.22em] text-text">
              {site.footerName}
            </p>
            <p className="mt-2 text-sm text-text-muted">{footer.tagline}</p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
            {footer.links.map((link) =>
              link.isPlaceholder || !link.href ? (
                <span
                  key={link.label}
                  title="PLACEHOLDER — add the URL in src/data/config.js"
                  className="cursor-not-allowed text-sm text-text-muted opacity-60"
                >
                  {link.label} (PLACEHOLDER)
                </span>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
                  className="text-sm text-text-muted transition-colors duration-300 hover:text-text"
                >
                  {link.label}
                </a>
              ),
            )}
            <button
              type="button"
              onClick={handleBackToTop}
              className="text-sm text-text-muted transition-colors duration-300 hover:text-text"
            >
              {footer.backToTop}
            </button>
          </nav>
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted/70">
          © {new Date().getFullYear()} {site.footerName}
        </p>
      </div>
    </footer>
  );
}
