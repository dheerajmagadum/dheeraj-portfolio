import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { hero } from "../data/config";
import Button from "./Button";
import OrbitVisual from "./OrbitVisual";

const socialIcons = { github: Github, linkedin: Linkedin, mail: Mail };

export default function Hero() {
  const reduced = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduced ? 0 : 0.1,
        delayChildren: reduced ? 0 : 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto grid w-full max-w-content gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-8"
      >
        <div>
          <motion.div variants={item}>
            <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(167,139,250,0.9)]" />
              {hero.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            id="hero-heading"
            className="mt-7 max-w-3xl text-balance text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            {hero.headlineLead}
            <span className="text-gradient">{hero.headlineHighlight}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 font-display text-lg font-medium text-text sm:text-xl"
          >
            {hero.greeting}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
          >
            {hero.description}
          </motion.p>

          <motion.div variants={item} className="mt-7 flex flex-wrap gap-2">
            {hero.identities.map((identity) => (
              <span
                key={identity}
                className="rounded-full border border-border bg-white/[0.035] px-3 py-1.5 text-xs text-text-muted"
              >
                {identity}
              </span>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button
              href={hero.secondaryCta.href}
              download={hero.secondaryCta.download}
              variant="secondary"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex items-center gap-3">
            {hero.socials.map((social) => {
              const Icon = socialIcons[social.icon];
              const classes =
                "grid min-h-11 min-w-11 place-items-center rounded-full border border-border text-text-muted transition-colors duration-300 hover:border-accent/50 hover:text-text";

              if (social.isPlaceholder || !social.href) {
                return (
                  <span
                    key={social.label}
                    title={`${social.label} — PLACEHOLDER`}
                    aria-label={`${social.label} placeholder. Add the URL in src/data/config.js`}
                    className={`${classes} cursor-not-allowed opacity-50`}
                  >
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                );
              }

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    social.href.startsWith("mailto:")
                      ? undefined
                      : "noreferrer noopener"
                  }
                  className={classes}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              );
            })}
          </motion.div>
        </div>

        <motion.div variants={item} className="w-full">
          <OrbitVisual />
        </motion.div>
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted transition-colors duration-300 hover:text-text"
      >
        Scroll
        <ArrowDown aria-hidden="true" className="h-3.5 w-3.5" />
      </a>
    </section>
  );
}
