import { motion, useReducedMotion } from "framer-motion";
import { about, exploring } from "../data/config";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

export default function About() {
  const reduced = useReducedMotion();

  const reveal = {
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="about-heading"
          eyebrow={about.eyebrow}
          title={about.heading}
          subtitle={about.subtitle}
        />

        <motion.div {...reveal} className="mx-auto mt-14 max-w-3xl space-y-5">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-text-muted sm:text-lg">
              {paragraph}
            </p>
          ))}

          <dl className="mt-9 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {about.info.map((info) => (
              <div key={info.label} className="bg-card px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {info.label}
                </dt>
                <dd className="mt-2 text-sm text-text sm:text-base">
                  {info.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="pt-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              {about.exploringLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {exploring.tags.map((tag, index) => (
                <Tag key={tag} animated delay={index * 0.25}>
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
