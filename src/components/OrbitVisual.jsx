import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { hero } from "../data/config";

const rings = [
  { size: "82%", duration: 44, dot: "bg-accent" },
  { size: "58%", duration: 32, dot: "bg-accent-2" },
  { size: "34%", duration: 22, dot: "bg-white/70" },
];

const labelPositions = [
  "left-[2%] top-[18%]",
  "right-[1%] top-[25%]",
  "bottom-[19%] left-[5%]",
  "bottom-[12%] right-[4%]",
];

export default function OrbitVisual() {
  const reduced = useReducedMotion();
  const containerRef = useRef(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 70, damping: 20 });
  const y = useSpring(pointerY, { stiffness: 70, damping: 20 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element || reduced) return undefined;

    const handleMove = (event) => {
      if (!window.matchMedia("(min-width: 768px)").matches) return;
      const rect = element.getBoundingClientRect();
      pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 18);
      pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 18);
    };

    const handleLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, [reduced, pointerX, pointerY]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      <div className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_65%)] blur-xl" />

      <motion.div
        style={{ x, y }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {rings.map((ring) => (
          <motion.div
            key={ring.size}
            className="absolute rounded-full border border-white/10"
            style={{ width: ring.size, height: ring.size }}
            animate={reduced ? undefined : { rotate: 360 }}
            transition={
              reduced
                ? undefined
                : {
                    duration: ring.duration,
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
          >
            <span
              className={`absolute left-1/2 -top-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full ${ring.dot} shadow-[0_0_14px_rgba(167,139,250,0.8)]`}
            />
          </motion.div>
        ))}

        <motion.div
          className="absolute grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-accent via-accent-2 to-accent shadow-[0_0_60px_-12px_rgba(167,139,250,0.85)] sm:h-28 sm:w-28"
          animate={reduced ? undefined : { scale: [1, 1.035, 1] }}
          transition={
            reduced
              ? undefined
              : { duration: 6, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <span className="font-display text-lg font-bold tracking-tight text-bg sm:text-xl">
            {hero.orbitCoreLabel}
          </span>
        </motion.div>

        {hero.orbitLabels.map((label, index) => (
          <motion.span
            key={label}
            className={`glass absolute rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text sm:text-xs ${labelPositions[index]}`}
            animate={reduced ? undefined : { y: [0, -8, 0] }}
            transition={
              reduced
                ? undefined
                : {
                    duration: 5 + index * 0.4,
                    delay: index * 0.55,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
          >
            {label}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}
