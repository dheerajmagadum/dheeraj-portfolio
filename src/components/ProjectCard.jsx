import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CarFront,
  Code2,
  Droplets,
  Folder,
  Github,
  Globe,
  Receipt,
} from "lucide-react";
import Button from "./Button";
import Tag from "./Tag";

const projectIcons = {
  code: Code2,
  parking: CarFront,
  waves: Droplets,
  receipt: Receipt,
  activity: Activity,
};

function ProjectLink({ href, label, icon: Icon }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex min-h-11 items-center gap-1.5 text-sm text-text-muted transition-colors duration-300 hover:text-text"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
      {label}
    </a>
  );
}

export default function ProjectCard({ project, featured = false }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const Icon = projectIcons[project.icon] ?? Folder;

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <article
        className={`project-card h-full rounded-3xl border border-border bg-card/80 p-5 sm:p-6 ${
          open ? "is-open" : ""
        } ${featured ? "lg:grid lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 lg:p-8" : ""}`}
      >
        <div
          className={`relative z-10 flex min-h-[180px] items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-bg-secondary/80 ${
            featured ? "" : "mb-6"
          }`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(167,139,250,0.16),transparent_55%)]" />
          <div className="relative flex flex-col items-center gap-3 px-4 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-white/[0.045]">
              <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-text-muted">
              PLACEHOLDER VISUAL
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col">
          <div className="flex flex-wrap items-center gap-3">
            <h3
              className={`font-display font-semibold leading-tight tracking-tight text-text ${
                featured ? "text-2xl sm:text-3xl" : "text-xl"
              }`}
            >
              {project.name}
            </h3>
            {project.status ? (
              <span className="rounded-full border border-accent/25 bg-accent/[0.07] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                {project.status}
              </span>
            ) : null}
          </div>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
            {project.date}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <Tag
                key={item}
                placeholder={project.stackIsPlaceholder}
                className="text-[11px]"
              >
                {item}
              </Tag>
            ))}
          </div>

          <div className="project-details mt-5">
            <div>
              <ul className="space-y-2 border-l border-border pl-4">
                {project.details.map((detail) => (
                  <li
                    key={detail}
                    className="break-words text-sm leading-relaxed text-text-muted"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button
              variant="secondary"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
            >
              {open ? "Hide details" : "View project"}
            </Button>
            <ProjectLink href={project.github} label="GitHub" icon={Github} />
            <ProjectLink href={project.live} label="Live Demo" icon={Globe} />
          </div>
        </div>
      </article>
    </motion.div>
  );
}
