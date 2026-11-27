import { motion, useReducedMotion } from "framer-motion";
import { Award, Folder, GraduationCap, Mic } from "lucide-react";
import { journey } from "../data/config";
import SectionHeading from "./SectionHeading";

const journeyIcons = {
  education: GraduationCap,
  projects: Folder,
  events: Mic,
  certifications: Award,
};

export default function Journey() {
  const reduced = useReducedMotion();

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="journey-heading"
          eyebrow={journey.eyebrow}
          title={journey.heading}
        />

        <div className="relative mt-14">
          <div className="absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-accent via-accent-2 to-transparent opacity-60" />
          <div className="absolute bottom-2 left-[15px] top-2 w-px bg-gradient-to-b from-accent/60 to-accent-2/30 blur-[4px]" />

          <ol className="space-y-8">
            {journey.items.map((item, index) => {
              const Icon = journeyIcons[item.icon] ?? Folder;

              return (
                <motion.li
                  key={`${item.category}-${item.title}`}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: reduced ? 0.2 : 0.5,
                    delay: reduced ? 0 : index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative pl-12"
                >
                  <motion.span
                    initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.4, delay: reduced ? 0 : 0.1 }}
                    className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-border bg-card"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 text-accent" />
                  </motion.span>

                  <article
                    className={`rounded-2xl border border-border p-5 sm:p-6 ${
                      item.isEmpty ? "bg-bg-secondary/60" : "bg-card/70"
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        {item.date}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                        {item.category}
                      </p>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold tracking-tight sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
                      {item.description}
                    </p>
                  </article>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
