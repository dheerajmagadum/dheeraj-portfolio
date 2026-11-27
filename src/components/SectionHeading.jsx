import { motion, useReducedMotion } from "framer-motion";

export default function SectionHeading({
  id,
  eyebrow,
  title,
  subtitle,
  center = false,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: reduced ? 0.2 : 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow ? (
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="text-balance text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </motion.div>
  );
}
