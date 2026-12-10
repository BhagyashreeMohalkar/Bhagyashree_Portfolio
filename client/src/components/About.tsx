import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const exploringTopics = [
  "Data Science",
  "Artificial Intelligence",
  "Machine Learning",
  "Software Development",
];

type HighlightItem = {
  index: string;
  label: string;
  title: string;
  meta: string;
  badge?: string;
  href?: string;
  linkLabel?: string;
};

const highlights: HighlightItem[] = [
  {
    index: "01",
    label: "Traineeship",
    title: "Project Work Trainee — BARC, Mumbai",
    meta: "Exposure to software engineering and applied research during my traineeship.",
    href: "#experience",
    linkLabel: "Experience",
  },
  {
    index: "02",
    label: "Innovation",
    title: "Four issued design patents",
    meta: "Four granted design patents, plus BoviCare AI copyright registration in progress.",
    href: "#patent",
    linkLabel: "Patents",
  },
  {
    index: "03",
    label: "Japan",
    title: "GCI World 2026 — Matsuo Laboratory, University of Tokyo",
    meta: "Focus on data science, Python, statistics, and machine learning.",
    badge: "Selected",
  },
  {
    index: "04",
    label: "Germany",
    title: "EXCELS ’26 – Digital Prep — University of Siegen",
    meta: "Artificial intelligence, sensor systems, wireless communication & research exchange.",
    badge: "Selected",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function About() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease: easeOutExpo },
        };

  return (
    <section id="about" className="relative overflow-hidden border-b py-14 sm:py-20">
      <div className="site-container relative">
        <motion.p {...fadeUp(0)} className="eyebrow flex items-center gap-2">
          <motion.span
            className="h-px w-5 origin-left"
            style={{ background: "var(--primary)" }}
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          />
          My background
        </motion.p>

        <motion.h2 {...fadeUp(0.06)} className="section-title">
          About me
        </motion.h2>

        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[1.45fr_.75fr] lg:gap-12">
          <motion.div {...fadeUp(0.12)} className="space-y-4">
            <p className="text-base font-medium leading-7 sm:text-[1.0625rem]">
              I’m pursuing a B.Tech in Electronics and Computer Engineering at Sanjivani
              College of Engineering, with an Honors specialization in Artificial
              Intelligence and Machine Learning.
            </p>
            <p className="text-sm leading-7 sm:text-[0.95rem]" style={{ color: "var(--muted)" }}>
              I’m curious about how things work. I enjoy solving problems, exploring new
              ideas, and putting what I learn into practice.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.18)}>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                {!reduceMotion && (
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                    style={{ background: "var(--primary)" }}
                  />
                )}
                <span
                  className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ background: "var(--primary)" }}
                />
              </span>
              <p className="eyebrow">What I’m exploring</p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {exploringTopics.map((topic, i) => {
                const isActive = activeTopic === topic;
                return (
                  <motion.button
                    key={topic}
                    type="button"
                    onClick={() => setActiveTopic(isActive ? null : topic)}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.06, ease: easeOutExpo }}
                    whileHover={reduceMotion ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    className="cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{
                      background: isActive ? "var(--primary)" : "var(--surface-alt)",
                      borderColor: isActive ? "var(--primary)" : "var(--border)",
                      color: isActive ? "#fff" : "var(--text)",
                    }}
                  >
                    {topic}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="mt-12 border-t pt-8">
          <motion.div
            {...fadeUp(0.1)}
            className="flex flex-wrap items-baseline justify-between gap-2"
          >
            <p className="eyebrow">Highlights</p>
            <p className="text-xs" style={{ color: "var(--muted)" }}>
              Key milestones &amp; international selections
            </p>
          </motion.div>

          <ul
            className="mt-4 divide-y border-y"
            onMouseLeave={() => setHoveredRow(null)}
          >
            {highlights.map((item, idx) => {
              const isHovered = hoveredRow === idx;
              return (
                <motion.li
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.08 + idx * 0.07, ease: easeOutExpo }}
                  onMouseEnter={() => setHoveredRow(idx)}
                  className="relative grid items-center gap-2 px-2 py-4 sm:grid-cols-[145px_1fr_auto] sm:gap-6 sm:px-3"
                >
                  {isHovered && !reduceMotion && (
                    <motion.span
                      layoutId="about-highlight-hover"
                      className="pointer-events-none absolute inset-0 z-0 rounded-lg"
                      style={{ background: "var(--surface-alt)" }}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-2.5">
                    <span
                      className="mono text-[11px] font-medium transition-opacity"
                      style={{
                        color: "var(--muted)",
                        opacity: isHovered ? 1 : 0.65,
                      }}
                    >
                      {item.index}
                    </span>
                    <span
                      className="mono text-[11px] font-semibold uppercase tracking-[.12em]"
                      style={{ color: "var(--primary)" }}
                    >
                      {item.label}
                    </span>
                  </div>

                  <motion.div
                    className="relative z-10"
                    animate={reduceMotion ? undefined : { x: isHovered ? 4 : 0 }}
                    transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  >
                    <h3 className="font-display text-base font-bold tracking-[-.02em]">
                      {item.title}
                    </h3>
                    <p
                      className="mt-0.5 text-xs leading-5 sm:text-sm"
                      style={{ color: "var(--muted)" }}
                    >
                      {item.meta}
                    </p>
                  </motion.div>

                  <div className="relative z-10 mt-1 flex items-center sm:mt-0 sm:justify-end">
                    {item.badge ? (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface)] px-2.5 py-1 text-[11px] font-semibold"
                        style={{ color: "var(--text)" }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: "var(--success)" }}
                        />
                        {item.badge}
                      </span>
                    ) : item.href ? (
                      <a
                        href={item.href}
                        className="group inline-flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-80"
                        style={{ color: "var(--primary)" }}
                      >
                        {item.linkLabel}
                        <ArrowDownRight
                          size={13}
                          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        />
                      </a>
                    ) : null}
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <motion.div
          {...fadeUp(0.15)}
          className="mt-8 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            More about my background
          </p>
          <motion.a
            href="https://www.linkedin.com/in/bhagyashree-mohalkar/"
            target="_blank"
            rel="noreferrer"
            whileHover={reduceMotion ? undefined : { y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            className="group inline-flex items-center gap-1.5 rounded-lg border bg-[var(--surface)] px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--primary)]"
            style={{ color: "var(--primary)" }}
          >
            LinkedIn
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
