import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  Cloud,
  Code2,
  FileCheck2,
} from "lucide-react";
import googleLogo from "@assets/images/google.png";
import nptelLogo from "@assets/images/nptel.png";
import talentbattleLogo from "@assets/images/talentbattle.png";
import udemyLogo from "@assets/images/UdemyLogo.webp";

type CoreCert = {
  code: string;
  title: string;
  issuer: string;
  date?: string;
  category: string;
  accent: string;
  logo?: string;
  icon?: "cloud" | "code";
  link: string;
};

const coreCertifications: CoreCert[] = [
  {
    code: "01",
    title: "Full-Stack AI Engineer 2026: ML, Deep Learning, GenerativeAI",
    issuer: "Udemy",
    date: "2026",
    category: "AI & Generative AI",
    accent: "var(--primary)",
    logo: udemyLogo,
    link: "https://drive.google.com/file/d/1txOCM6WAJSq5uVuKu22h1S6yJUr8mZjU/view",
  },
  {
    code: "02",
    title: "Data Science Methods & Algorithms (2026)",
    issuer: "Udemy",
    date: "2026",
    category: "Data Science",
    accent: "var(--teal)",
    logo: udemyLogo,
    link: "https://drive.google.com/file/d/1P4RxxiilbJrWgWNtnE9THp9S5msUmUmc/view?usp=sharing",
  },
  {
    code: "03",
    title: "Data Analytics with Cloud Computing and AI Features",
    issuer: "Godrej Infotech",
    category: "Cloud & Analytics",
    accent: "var(--primary)",
    icon: "cloud",
    link: "https://drive.google.com/file/d/1gcCpwdVlqphAXX4y1WdHr62Bn4yf1leZ/view",
  },
  {
    code: "04",
    title: "Cloud Engineer Certificate",
    issuer: "Google Cloud",
    date: "2025",
    category: "Cloud Infrastructure",
    accent: "var(--teal)",
    logo: googleLogo,
    link: "https://drive.google.com/file/d/1TZMUvfY2zxrktIizZLiGl4etofc1sRjL/view?usp=sharing",
  },
  {
    code: "05",
    title: "Machine Learning",
    issuer: "Talent Battle",
    date: "2024",
    category: "Machine Learning",
    accent: "var(--violet)",
    logo: talentbattleLogo,
    link: "https://drive.google.com/file/d/1-6nkqmeawCzgFnYJ6a9xgKOKa-_1PfcO/view?usp=sharing",
  },
  {
    code: "06",
    title: "Data Science with Python (Capsule Course)",
    issuer: "Applied Python",
    category: "Data Science",
    accent: "var(--primary)",
    icon: "code",
    link: "https://drive.google.com/file/d/1IRdzfV9fIiSgt0qsw51MXeuBjWmdp0gw/view",
  },
];

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

export default function Certifications() {
  const reduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay, ease: easeOutExpo },
        };

  return (
    <section id="certifications" className="section section-alt border-b">
      <div className="site-container">
        <motion.p {...fadeUp(0)} className="eyebrow flex items-center gap-2">
          <motion.span
            className="h-px w-5 origin-left"
            style={{ background: "var(--primary)" }}
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          />
          Credentials
        </motion.p>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <motion.h2 {...fadeUp(0.06)} className="section-title">
              Certifications.
            </motion.h2>
            <motion.p {...fadeUp(0.12)} className="section-copy">
              Verified industry training, cloud &amp; AI engineering credentials, and
              national NPTEL distinctions.
            </motion.p>
          </div>

          <motion.div
            {...fadeUp(0.14)}
            className="inline-flex items-center gap-2 self-start rounded-lg border bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold sm:self-auto"
          >
            <BadgeCheck size={15} style={{ color: "var(--primary)" }} />
            <span>8 Verified Credentials</span>
          </motion.div>
        </div>

        {/* 01 / Technical & Industry Certifications */}
        <div className="mt-12">
          <motion.p {...fadeUp(0.08)} className="eyebrow mb-5">
            01 / AI, Data Science &amp; Cloud
          </motion.p>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreCertifications.map((cert, idx) => (
              <motion.a
                key={cert.title}
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                {...fadeUp(0.05 * idx)}
                whileHover={reduceMotion ? undefined : { y: -5 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                transition={{ type: "spring", stiffness: 340, damping: 25 }}
                className="card group relative flex min-h-56 flex-col overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:min-h-60 sm:p-6"
              >
                {/* Top animated accent line */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                  style={{ background: cert.accent }}
                />

                {/* Subtle Hero-inspired corner dot matrix */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-4 grid grid-cols-3 gap-1 opacity-20 transition-opacity duration-300 group-hover:opacity-55"
                >
                  {Array.from({ length: 9 }, (_, i) => (
                    <i
                      key={i}
                      className="h-1 w-1 rounded-full"
                      style={{ background: cert.accent }}
                    />
                  ))}
                </div>

                {/* Framed issuer icon/logo + code */}
                <div className="flex items-center gap-3.5">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border bg-[var(--surface-alt)] p-2 transition-colors duration-200 group-hover:border-[var(--primary)]">
                    {cert.logo ? (
                      <img
                        className="h-full w-full object-contain"
                        src={cert.logo}
                        alt={cert.issuer}
                      />
                    ) : cert.icon === "cloud" ? (
                      <Cloud size={20} style={{ color: cert.accent }} />
                    ) : (
                      <Code2 size={20} style={{ color: cert.accent }} />
                    )}
                  </div>

                  <div className="min-w-0 pr-6">
                    <span
                      className="mono text-[10px] font-semibold uppercase tracking-[.12em]"
                      style={{ color: cert.accent }}
                    >
                      {cert.category}
                    </span>
                    <p
                      className="mt-0.5 truncate text-xs font-semibold"
                      style={{ color: "var(--muted)" }}
                    >
                      {cert.issuer}
                      {cert.date ? ` · ${cert.date}` : ""}
                    </p>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display mt-5 text-base font-bold leading-snug transition-colors duration-200 group-hover:text-[var(--primary)] sm:text-[1.0625rem]">
                  {cert.title}
                </h3>

                {/* Verified footer action */}
                <div className="mt-auto flex items-center justify-between border-t pt-4">
                  <span
                    className="mono inline-flex items-center gap-1.5 text-[11px]"
                    style={{ color: "var(--muted)" }}
                  >
                    <FileCheck2 size={13} style={{ color: cert.accent }} />
                    {cert.code} · Credential
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-bold text-[var(--primary)] transition-colors duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white dark:group-hover:text-slate-950">
                    View
                    <ArrowUpRight
                      size={13}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* 02 / NPTEL National Certifications */}
        <div className="mt-12">
          <motion.p {...fadeUp(0.08)} className="eyebrow mb-5">
            02 / NPTEL National Certifications
          </motion.p>

          <div className="grid gap-5 lg:grid-cols-[1.25fr_0.95fr]">
            {/* Highlighted Top 5% Distinction Card with Animated Score Ring */}
            <motion.a
              href="https://drive.google.com/file/d/1oVQK6Vt5586FxwaEz85WHsxOz-VtEiXZ/view"
              target="_blank"
              rel="noreferrer"
              {...fadeUp(0.06)}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              transition={{ type: "spring", stiffness: 340, damping: 25 }}
              className="card group relative flex flex-col justify-between overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px]"
                style={{ background: "var(--success)" }}
              />

              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="grid h-10 w-10 place-items-center rounded-lg border bg-[var(--surface-alt)] p-1.5">
                      <img
                        className="h-full w-full object-contain"
                        src={nptelLogo}
                        alt="NPTEL"
                      />
                    </div>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-md border bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-semibold"
                      style={{ color: "var(--success)" }}
                    >
                      <Award size={12} />
                      Top 5% Nationwide · Elite + Silver
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-extrabold tracking-[-.02em] transition-colors group-hover:text-[var(--primary)]">
                    Enhancing Soft Skills &amp; Personality
                  </h3>
                  <p
                    className="mt-2 text-sm leading-6"
                    style={{ color: "var(--muted)" }}
                  >
                    Awarded Elite + Silver certification by NPTEL, ranking in the top 5%
                    of candidates nationwide with an 84% score.
                  </p>
                </div>

                {/* Animated 84% Circular Gauge */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center self-start sm:self-center">
                  <svg className="h-24 w-24 -rotate-90" viewBox="0 0 88 88">
                    <circle
                      cx="44"
                      cy="44"
                      r="36"
                      fill="none"
                      stroke="var(--border)"
                      strokeWidth="6"
                    />
                    <motion.circle
                      cx="44"
                      cy="44"
                      r="36"
                      fill="none"
                      stroke="var(--success)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      initial={reduceMotion ? { pathLength: 0.84 } : { pathLength: 0 }}
                      whileInView={{ pathLength: 0.84 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1.1, ease: easeOutExpo }}
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="font-display block text-lg font-extrabold leading-none">
                      84%
                    </span>
                    <span
                      className="mono mt-0.5 block text-[9px] uppercase tracking-wider"
                      style={{ color: "var(--muted)" }}
                    >
                      Score
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t pt-4">
                <span className="mono text-[11px]" style={{ color: "var(--muted)" }}>
                  NPTEL · National Distinction
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border bg-[var(--surface-alt)] px-3 py-1 text-xs font-bold text-[var(--primary)] transition-colors duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white dark:group-hover:text-slate-950">
                  View credential
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </motion.a>

            {/* NPTEL Project Management Card */}
            <motion.a
              href="https://drive.google.com/file/d/1yOSpX8IuTwqRSEMrm-B1KWASWknQIBYr/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              {...fadeUp(0.1)}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              transition={{ type: "spring", stiffness: 340, damping: 25 }}
              className="card group relative flex flex-col justify-between overflow-hidden p-5 transition-[border-color,box-shadow] duration-200 hover:border-[var(--primary)] hover:shadow-lg sm:p-7"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                style={{ background: "var(--primary)" }}
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg border bg-[var(--surface-alt)] p-1.5">
                      <img
                        className="h-full w-full object-contain"
                        src={nptelLogo}
                        alt="NPTEL"
                      />
                    </div>
                    <div>
                      <span
                        className="mono text-[10px] font-semibold uppercase tracking-[.12em]"
                        style={{ color: "var(--primary)" }}
                      >
                        Management
                      </span>
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--muted)" }}
                      >
                        NPTEL · 2025
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="font-display mt-5 text-xl font-extrabold tracking-[-.02em] transition-colors group-hover:text-[var(--primary)]">
                  Project Management
                </h3>
                <p
                  className="mt-2 text-sm leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  Structured coursework covering project planning, scheduling, risk
                  assessment, and execution frameworks for engineering teams.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t pt-4">
                <span className="mono text-[11px]" style={{ color: "var(--muted)" }}>
                  NPTEL · Verified Certificate
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border bg-[var(--surface-alt)] px-3 py-1 text-xs font-bold text-[var(--primary)] transition-colors duration-200 group-hover:border-[var(--primary)] group-hover:bg-[var(--primary)] group-hover:text-white dark:group-hover:text-slate-950">
                  View credential
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
