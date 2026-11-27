import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/config";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  const reduced = useReducedMotion();
  const featured = projects.items.find((project) => project.featured);
  const rest = projects.items.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="projects-heading"
          eyebrow={projects.eyebrow}
          title={projects.heading}
          subtitle={projects.subtitle}
        />

        <div className="mt-14 space-y-6">
          {featured ? <ProjectCard key={featured.id} project={featured} featured /> : null}

          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-6 md:grid-cols-2"
          >
            {rest.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
