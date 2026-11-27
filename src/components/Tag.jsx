import { motion, useReducedMotion } from "framer-motion";

export default function Tag({
  children,
  className = "",
  animated = false,
  delay = 0,
  icon: Icon,
  placeholder = false,
}) {
  const reduced = useReducedMotion();
  const animate = animated && !reduced ? { y: [0, -4, 0] } : undefined;

  return (
    <motion.span
      animate={animate}
      transition={
        animate
          ? { duration: 4.5, delay, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
      title={placeholder ? "PLACEHOLDER — pending confirmation" : undefined}
      className={`inline-flex min-h-8 items-center gap-2 rounded-full border border-border bg-white/[0.045] px-3 py-1.5 text-xs text-text-muted ${className}`}
    >
      {Icon ? <Icon aria-hidden="true" className="h-3.5 w-3.5 text-accent" /> : null}
      <span>{children}</span>
      {placeholder ? (
        <span className="font-mono text-[9px] uppercase tracking-wider text-accent">
          PLACEHOLDER
        </span>
      ) : null}
    </motion.span>
  );
}
