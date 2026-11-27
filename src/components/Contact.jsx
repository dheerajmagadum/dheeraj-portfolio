import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { contact } from "../data/config";
import Button from "./Button";
import SectionHeading from "./SectionHeading";

const tileIcons = { github: Github, linkedin: Linkedin, mail: Mail };

function ContactTile({ tile }) {
  const Icon = tileIcons[tile.icon] ?? Mail;

  const content = (
    <>
      <span className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white/[0.04]">
        <Icon aria-hidden="true" className="h-5 w-5 text-accent" />
      </span>
      <span className="min-w-0">
        <span className="block font-display text-sm font-semibold text-text">
          {tile.label}
        </span>
        <span className="mt-1 block break-words text-xs text-text-muted">
          {tile.value}
        </span>
      </span>
    </>
  );

  const classes =
    "flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-bg-secondary/70 p-4 text-left transition-colors duration-300";

  if (tile.isPlaceholder || !tile.href) {
    return (
      <div
        aria-label={`${tile.label}. PLACEHOLDER. ${tile.value}`}
        title="PLACEHOLDER — add the URL in src/data/config.js"
        className={`${classes} cursor-not-allowed opacity-70`}
      >
        {content}
      </div>
    );
  }

  return (
    <a
      href={tile.href}
      target={tile.href.startsWith("mailto:") ? undefined : "_blank"}
      rel={tile.href.startsWith("mailto:") ? undefined : "noreferrer noopener"}
      className={`${classes} hover:border-accent/50`}
    >
      {content}
    </a>
  );
}

export default function Contact() {
  const reduced = useReducedMotion();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <SectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.heading}
          center
        />

        <motion.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0.2 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <div className="rounded-[1.75rem] bg-gradient-to-br from-accent/50 via-white/10 to-accent-2/50 p-px">
            <div className="rounded-[calc(1.75rem-1px)] bg-card/95 p-6 sm:p-9">
              <p className="max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
                {contact.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={contact.primaryCta.href}>
                  {contact.primaryCta.label}
                </Button>
                <Button
                  href={contact.secondaryCta.href}
                  download={contact.secondaryCta.download}
                  variant="secondary"
                >
                  {contact.secondaryCta.label}
                </Button>
              </div>

              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                {contact.tiles.map((tile) => (
                  <ContactTile key={tile.label} tile={tile} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
