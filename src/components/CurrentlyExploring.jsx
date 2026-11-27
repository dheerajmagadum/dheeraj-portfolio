import { motion, useReducedMotion } from "framer-motion";
import { exploring } from "../data/config";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

export default function CurrentlyExploring() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-labelledby="exploring-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="exploring-heading"
          eyebrow={exploring.eyebrow}
          title={exploring.heading}
          center
        />

        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 overflow-hidden rounded-3xl border border-border bg-card/60 px-6 py-12 sm:px-10"
        >
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.18),transparent_65%)] blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(96,165,250,0.14),transparent_65%)] blur-2xl" />

          <div className="relative flex flex-wrap justify-center gap-3">
            {exploring.tags.map((tag, index) => (
              <Tag
                key={tag}
                animated
                delay={index * 0.3}
                className="border-accent/20 bg-accent/[0.06] px-4 py-2 text-sm text-text"
              >
                {tag}
              </Tag>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
