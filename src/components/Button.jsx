import { motion, useReducedMotion } from "framer-motion";

const variants = {
  primary:
    "bg-gradient-to-r from-accent to-accent-2 text-bg shadow-[0_12px_40px_-18px_rgba(167,139,250,0.9)]",
  secondary:
    "border border-border bg-white/[0.04] text-text hover:border-accent/50 hover:bg-white/[0.07]",
  ghost: "text-text-muted hover:text-text",
};

export default function Button({
  children,
  href,
  download,
  onClick,
  variant = "primary",
  icon: Icon,
  className = "",
  type = "button",
  ...rest
}) {
  const reduced = useReducedMotion();
  const motionProps = reduced
    ? {}
    : { whileHover: { y: -2 }, whileTap: { scale: 0.98 } };

  const classes = [
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium",
    "transition-colors duration-300",
    variants[variant] ?? variants.primary,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {Icon ? <Icon aria-hidden="true" className="h-4 w-4" /> : null}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download ? "" : undefined}
        className={classes}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
