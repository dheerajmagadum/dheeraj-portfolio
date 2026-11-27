import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Brain,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Github,
  Globe,
  Layers,
  Terminal,
} from "lucide-react";
import { skills } from "../data/config";
import SectionHeading from "./SectionHeading";
import Tag from "./Tag";

const skillIcons = {
  code: Code2,
  database: Database,
  brain: Brain,
  layers: Layers,
  globe: Globe,
  cpu: Cpu,
  git: GitBranch,
  github: Github,
  terminal: Terminal,
  sensor: Activity,
};

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="skills-heading"
          eyebrow={skills.eyebrow}
          title={skills.heading}
          subtitle={skills.subtitle}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.categories.map((category, categoryIndex) => {
            const CategoryIcon = skillIcons[category.icon] ?? Code2;

            return (
              <motion.article
                key={category.title}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduced ? 0.2 : 0.5,
                  delay: reduced ? 0 : categoryIndex * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="skill-card glass h-full rounded-3xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white/[0.04]">
                    <CategoryIcon aria-hidden="true" className="h-5 w-5 text-accent" />
                  </span>
                  <h3 className="font-display text-lg font-semibold tracking-tight">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.items.map((item) => {
                    const ItemIcon = skillIcons[item.icon];

                    return (
                      <Tag
                        key={item.name}
                        icon={ItemIcon}
                        placeholder={item.isPlaceholder}
                        className="text-[11px]"
                      >
                        {item.name}
                      </Tag>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
